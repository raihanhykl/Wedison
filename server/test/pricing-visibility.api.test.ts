/**
 * Integration tests for the "Show prices on the website" switch. Runs the real Express app against
 * the local database (server/.env); the setting row is restored to what it was afterwards.
 */
import "dotenv/config";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import request from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

// revalidate.ts reads its targets once at import: point them at a local stub before loading the app.
let stub: Server;
let stubStatus = 200;
let calls: { secret: unknown; tags: string[] }[] = [];
let app: Awaited<ReturnType<typeof load>>["app"];
let prisma: Awaited<ReturnType<typeof load>>["prisma"];
let cache: Awaited<ReturnType<typeof load>>["cache"];
async function load() {
  const [{ createApp }, db, cache] = await Promise.all([import("../src/app.js"), import("../src/lib/prisma.js"), import("../src/lib/cache.js")]);
  return { app: createApp(), prisma: db.prisma, cache };
}

const KEY = "pricing_visibility";
const RUN = `v${Date.now().toString(36)}`;
const ADMIN = "/api/v1/admin/pricing";
const PUBLIC = "/api/v1/public/pricing";
type Agent = ReturnType<typeof request.agent>;
let admin: Agent;
let viewer: Agent;
let before: { value: unknown; createdById: string | null; updatedById: string | null } | null;

beforeAll(async () => {
  stub = createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      calls.push({ secret: req.headers["x-revalidate-secret"], tags: JSON.parse(body).tags });
      res.writeHead(stubStatus).end("{}");
    });
  });
  await new Promise<void>((r) => stub.listen(0, "127.0.0.1", r));
  vi.stubEnv("REVALIDATE_URL", `http://127.0.0.1:${(stub.address() as AddressInfo).port}`);
  vi.stubEnv("REVALIDATE_SECRET", "test-secret");
  ({ app, prisma, cache } = await load());

  before = await prisma.setting.findUnique({ where: { key: KEY } });
  admin = request.agent(app);
  const login = await admin
    .post("/api/v1/auth/login")
    .send({ email: (process.env.SEED_ADMIN_EMAIL ?? "admin@wedison.co").toLowerCase(), password: process.env.SEED_ADMIN_PASSWORD ?? "Wedison2026!" });
  expect(login.status, JSON.stringify(login.body)).toBe(200);

  const role = await admin.post("/api/v1/admin/roles").send({ name: `${RUN} viewer`, description: "test", permissions: ["pricing.view"] });
  expect(role.status, JSON.stringify(role.body)).toBe(201);
  const user = await admin.post("/api/v1/admin/users").send({ name: `${RUN} viewer`, email: `${RUN}@example.test`, password: "Viewer-Test-2026!", roleId: role.body.data.id });
  expect(user.status, JSON.stringify(user.body)).toBe(201);
  viewer = request.agent(app);
  expect((await viewer.post("/api/v1/auth/login").send({ email: `${RUN}@example.test`, password: "Viewer-Test-2026!" })).status).toBe(200);
});

afterAll(async () => {
  await prisma.setting.deleteMany({ where: { key: KEY } });
  if (before) await prisma.setting.create({ data: { key: KEY, value: before.value as object, createdById: before.createdById, updatedById: before.updatedById } });
  await prisma.user.deleteMany({ where: { email: `${RUN}@example.test` } });
  await prisma.role.deleteMany({ where: { name: `${RUN} viewer` } });
  await prisma.activityLog.deleteMany({ where: { entity: KEY, createdAt: { gte: started } } });
  cache.invalidate([cache.CacheTags.pricing], { notifyFrontend: false });
  await prisma.$disconnect();
  vi.unstubAllEnvs();
  await new Promise((r) => stub.close(r));
});
const started = new Date();

beforeEach(async () => {
  stubStatus = 200;
  await prisma.setting.deleteMany({ where: { key: KEY } });
  calls = [];
});

const set = (agent: Agent, body: object) => agent.put(`${ADMIN}/visibility`).send(body);
const publicPricing = () => request(app).get(PUBLIC);

describe("pricing visibility switch", () => {
  it("shows prices when the switch was never set", async () => {
    const res = await publicPricing();
    expect(res.body.visible).toBe(true);
    expect(res.body.entries.length).toBeGreaterThan(0);
    expect((await admin.get(ADMIN)).body.data).toMatchObject({ visible: true, visibilityMeta: null });
  });

  it("returns no price data at all from the public API while hidden, then everything again", async () => {
    const shown = (await publicPricing()).body; // also warms the API cache
    const off = await set(admin, { visible: false });
    expect(off.status, JSON.stringify(off.body)).toBe(200);
    expect(off.body.data).toMatchObject({ visible: false, published: true });

    const hidden = await publicPricing();
    expect(hidden.status).toBe(200);
    expect(hidden.body).toEqual({ visible: false });
    expect(hidden.headers["cache-control"]).toBe("no-store");

    expect((await set(admin, { visible: true })).status).toBe(200);
    expect((await publicPricing()).body).toEqual(shown);
  });

  it("keeps the admin data intact and editable while hidden", async () => {
    const a = (await admin.get(ADMIN)).body.data;
    await set(admin, { visible: false });
    const b = (await admin.get(ADMIN)).body.data;
    expect(b.visible).toBe(false);
    expect(b.entries).toEqual(a.entries);
    expect(b.consumerFinancing).toEqual(a.consumerFinancing);
  });

  it("is not switched back on by saving the other pricing settings", async () => {
    await set(admin, { visible: false });
    const settings = (await admin.get(`${ADMIN}/settings`)).body.data;
    expect((await admin.put(`${ADMIN}/settings`).send(settings)).status).toBe(200);
    expect((await publicPricing()).body).toEqual({ visible: false });
  });

  it("takes effect even if the row changes behind the API cache", async () => {
    await publicPricing();
    await prisma.setting.create({ data: { key: KEY, value: { visible: false } } });
    expect((await publicPricing()).body).toEqual({ visible: false });
  });

  it("hides prices when the stored value is corrupt", async () => {
    for (const value of [{}, { visible: "true" }, [], "x"]) {
      await prisma.setting.upsert({ where: { key: KEY }, update: { value }, create: { key: KEY, value } });
      expect((await publicPricing()).body, JSON.stringify(value)).toEqual({ visible: false });
    }
  });

  it("rejects anything but a strict boolean", async () => {
    for (const body of [{}, { visible: "false" }, { visible: 0 }, { visible: null }, { visible: false, extra: 1 }]) {
      expect((await set(admin, body)).status, JSON.stringify(body)).toBe(400);
    }
    expect(await prisma.setting.findUnique({ where: { key: KEY } })).toBeNull();
  });

  it("requires login and write permission", async () => {
    expect((await request(app).put(`${ADMIN}/visibility`).send({ visible: false })).status).toBe(401);
    expect((await viewer.get(ADMIN)).body.data.visible).toBe(true);
    expect((await set(viewer, { visible: false })).status).toBe(403);
    expect((await publicPricing()).body.visible).toBe(true);
  });

  it("refreshes the website with the pricing tag and reports when that fails", async () => {
    expect((await set(admin, { visible: false })).body.data.published).toBe(true);
    expect(calls).toEqual([{ secret: "test-secret", tags: ["pricing"] }]);
    stubStatus = 500;
    calls = [];
    const res = await set(admin, { visible: true });
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ visible: true, published: false });
    expect(calls).toHaveLength(2); // one retry
  });

  it("records who changed it in the audit fields and the activity log", async () => {
    const res = await set(admin, { visible: false });
    expect(res.body.data.meta.updatedBy?.email).toBe((process.env.SEED_ADMIN_EMAIL ?? "admin@wedison.co").toLowerCase());
    await vi.waitFor(async () => {
      const log = await prisma.activityLog.findFirst({ where: { entity: KEY, createdAt: { gte: started } }, orderBy: { createdAt: "desc" } });
      expect(log).toMatchObject({ action: "update", summary: "Turned OFF prices on the website", meta: { from: true, to: false, published: true } });
    });
  });
});

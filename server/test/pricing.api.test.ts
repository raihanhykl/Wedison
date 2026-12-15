/**
 * Integration tests for the Pricing module. Runs the real Express app against the local
 * database (server/.env). Rows created here are prefixed with the run id and removed afterwards.
 */
import "dotenv/config";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { prisma } from "../src/lib/prisma.js";
import { invalidate, CacheTags } from "../src/lib/cache.js";

const app = createApp();
const RUN = `t${Date.now().toString(36)}`;
const ADMIN_EMAIL = (process.env.SEED_ADMIN_EMAIL ?? "admin@wedison.co").toLowerCase();
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD ?? "Wedison2026!";

type Agent = ReturnType<typeof request.agent>;
let admin: Agent;
let regionId = "";
let schemeId = "";

beforeAll(async () => {
  admin = request.agent(app);
  const res = await admin.post("/api/v1/auth/login").send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
  expect(res.status, JSON.stringify(res.body)).toBe(200);
});

afterAll(async () => {
  await prisma.priceRegion.deleteMany({ where: { slug: { startsWith: RUN } } });
  await prisma.pricingScheme.deleteMany({ where: { slug: { startsWith: RUN } } });
  await prisma.financingPartner.deleteMany({ where: { nameKey: { startsWith: RUN } } });
  invalidate([CacheTags.pricing], { notifyFrontend: false });
  await prisma.$disconnect();
});

describe("pricing admin", () => {
  it("requires login", async () => {
    const res = await request(app).get("/api/v1/admin/pricing");
    expect(res.status).toBe(401);
  });

  it("returns everything in one call", async () => {
    const res = await admin.get("/api/v1/admin/pricing");
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("regions");
    expect(res.body.data).toHaveProperty("schemes");
    expect(res.body.data).toHaveProperty("entries");
    expect(res.body.data).toHaveProperty("terms");
    expect(res.body.data).toHaveProperty("consumerFinancing");
    expect(res.body.data.financingPartners).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: "WOM" }),
      expect.objectContaining({ id: "AEON" }),
    ]));
    expect(res.body.data.settings.supercharge.tariff).toHaveProperty("athena");
  });

  it("creates a region and a scheme", async () => {
    const r = await admin.post("/api/v1/admin/pricing/regions").send({ slug: `${RUN}-surabaya`, nameId: "Surabaya", nameEn: "Surabaya", priceLabelId: "Harga OTR Surabaya", priceLabelEn: "OTR price, Surabaya", sortOrder: 50 });
    expect(r.status, JSON.stringify(r.body)).toBe(201);
    regionId = r.body.data.id;
    const dup = await admin.post("/api/v1/admin/pricing/regions").send({ slug: `${RUN}-surabaya`, nameId: "Surabaya", nameEn: "Surabaya" });
    expect(dup.status).toBe(409);

    const s = await admin.post("/api/v1/admin/pricing/schemes").send({ slug: `${RUN}-promo`, kind: "PURCHASE", nameId: "Promo Tes", nameEn: "Test Promo", audience: "ALL", isPublic: false, sortOrder: 50 });
    expect(s.status, JSON.stringify(s.body)).toBe(201);
    schemeId = s.body.data.id;
  });

  it("rejects purchase rows where net != OTR - discount", async () => {
    const res = await admin.put("/api/v1/admin/pricing/entries").send({ regionId, schemeId, rows: [{ model: "BEES", variant: "SINGLE", otrPrice: 21900000, discount: 2400000, netPrice: 1 }] });
    expect(res.status).toBe(400);
  });

  it("upserts price rows and terms", async () => {
    const res = await admin.put("/api/v1/admin/pricing/entries").send({
      regionId,
      schemeId,
      rows: [
        { model: "BEES", variant: "SINGLE", otrPrice: 21900000, discount: 2400000, netPrice: 19500000 },
        { model: "ATHENA", variant: "REGULAR", otrPrice: 36900000, discount: 3300000, netPrice: 33600000 },
      ],
    });
    expect(res.status, JSON.stringify(res.body)).toBe(200);
    expect(res.body.items).toHaveLength(2);

    // Upsert again with a changed number -> same row count, new value.
    const again = await admin.put("/api/v1/admin/pricing/entries").send({ regionId, schemeId, rows: [{ model: "BEES", variant: "SINGLE", otrPrice: 21900000, discount: 2900000, netPrice: 19000000 }] });
    expect(again.status).toBe(200);
    const rows = await prisma.priceEntry.findMany({ where: { regionId, schemeId } });
    expect(rows).toHaveLength(2);
    expect(rows.find((r) => r.model === "BEES")?.netPrice).toBe(19000000);

    const terms = await admin.put("/api/v1/admin/pricing/terms").send({ regionId, schemeId, includedId: ["2x Kunci mekanik"], includedEn: ["2x Mechanical keys"], termsId: ["Promo terbatas."], termsEn: ["Limited promo."], partners: ["Kredivo"], validFrom: "2026-10-01T00:00:00.000Z" });
    expect(terms.status, JSON.stringify(terms.body)).toBe(200);
    expect(terms.body.data.partners).toEqual(["Kredivo"]);
  });

  it("hides non-public schemes from the public snapshot and exposes public ones", async () => {
    const hidden = await request(app).get("/api/v1/public/pricing/");
    expect(hidden.status).toBe(200);
    expect(hidden.body.schemes.some((s: { slug: string }) => s.slug === `${RUN}-promo`)).toBe(false);

    const pub = await admin.patch(`/api/v1/admin/pricing/schemes/${schemeId}`).send({ isPublic: true });
    expect(pub.status).toBe(200);
    const shown = await request(app).get("/api/v1/public/pricing/");
    const scheme = shown.body.schemes.find((s: { slug: string }) => s.slug === `${RUN}-promo`);
    expect(scheme).toMatchObject({ kind: "purchase", audience: "all" });
    const entry = shown.body.entries.find((e: { region: string; scheme: string; model: string }) => e.scheme === `${RUN}-promo` && e.model === "bees");
    expect(entry).toMatchObject({ region: `${RUN}-surabaya`, variant: "single", netPrice: 19000000 });
    expect(shown.body.settings.supercharge.tariff.edpower).toBeGreaterThan(0);
  });

  it("accepts the new models (Bees Pro, Tank) and exposes them with URL-style ids", async () => {
    const res = await admin.put("/api/v1/admin/pricing/entries").send({
      regionId,
      schemeId,
      rows: [
        { model: "BEES_PRO", variant: "SINGLE", otrPrice: 36900000, discount: 4900000, netPrice: 32000000 },
        { model: "TANK", variant: "SINGLE", otrPrice: 45900000, discount: 6400000, netPrice: 39500000 },
      ],
    });
    expect(res.status).toBe(200);
    const pub = await request(app).get("/api/v1/public/pricing/");
    const mine = pub.body.entries.filter((e: { scheme: string }) => e.scheme === `${RUN}-promo`);
    expect(mine.find((e: { model: string }) => e.model === "bees-pro")).toMatchObject({ netPrice: 32000000, variant: "single" });
    expect(mine.find((e: { model: string }) => e.model === "tank")).toMatchObject({ netPrice: 39500000 });
    expect(mine.some((e: { model: string }) => e.model === "bees_pro")).toBe(false);
    // Tarif SuperCharge model baru belum ditetapkan → null sampai diisi di admin.
    expect(pub.body.settings.supercharge.tariff).toHaveProperty("bees-pro");
    expect(pub.body.settings.supercharge.tariff).toHaveProperty("tank");
  });

  it("saves settings with validation", async () => {
    const current = await admin.get("/api/v1/admin/pricing/settings");
    expect(current.status).toBe(200);
    const bad = await admin.put("/api/v1/admin/pricing/settings").send({ ...current.body.data, supercharge: { ...current.body.data.supercharge, tariff: { ...current.body.data.supercharge.tariff, athena: -1 } } });
    expect(bad.status).toBe(400);
    const ok = await admin.put("/api/v1/admin/pricing/settings").send(current.body.data);
    expect(ok.status).toBe(200);
  });

  it("publishes and hides consumer financing by region without recalculating payable DP", async () => {
    const url = "/api/v1/admin/pricing/consumer-financing";
    const plan = {
      regionId, partnerId: "AEON", model: "ATHENA", variant: "EXTENDED", isActive: true,
      otrPrice: 39_900_000, tenors: [6, 24],
      rows: [{ downPayment: 6_000_000, promoDownPayment: 5_700_000, payableDownPayment: 0, installments: [6_510_000, 1_820_000] }],
    };
    expect((await request(app).put(url).send(plan)).status).toBe(401);
    expect((await admin.put(url).send({ ...plan, tenors: [24, 24] })).status).toBe(400);
    expect((await admin.put(url).send({ ...plan, tenors: [24] })).status).toBe(400);
    expect((await admin.put(url).send({ ...plan, variant: "SINGLE" })).status).toBe(400);
    const saved = await admin.put(url).send(plan);
    expect(saved.status, JSON.stringify(saved.body)).toBe(200);
    const read = async () => {
      const response = await request(app).get("/api/v1/public/pricing");
      expect(response.status).toBe(200);
      return response.body.consumerFinancing.find((item: { region: string }) => item.region === `${RUN}-surabaya`);
    };
    expect(await read()).toMatchObject({ partner: "AEON", model: "athena", variant: "extended", tenors: [6, 24], rows: plan.rows });

    const hidden = await admin.put(url).send({ ...plan, isActive: false });
    expect(hidden.body.data.id).toBe(saved.body.data.id);
    expect(await read()).toBeUndefined();
    expect((await admin.put(url).send(plan)).status).toBe(200);
    expect((await admin.patch(`/api/v1/admin/pricing/regions/${regionId}`).send({ isActive: false })).status).toBe(200);
    expect(await read()).toBeUndefined();
  });

  it("creates, renames, and hides a dynamic partner without changing its saved schemes", async () => {
    const path = "/api/v1/admin/pricing/consumer-financing";
    const name = `${RUN} Finance`;
    expect((await request(app).post(`${path}/partners`).send({ name, isActive: true })).status).toBe(401);
    const created = await admin.post(`${path}/partners`).send({ name, isActive: true });
    expect(created.status, JSON.stringify(created.body)).toBe(201);
    const partnerId = created.body.data.id;
    expect((await admin.post(`${path}/partners`).send({ name: `  ${RUN.toUpperCase()}   finance `, isActive: true })).status).toBe(409);

    const region = await admin.post("/api/v1/admin/pricing/regions").send({ slug: `${RUN}-dynamic`, nameId: "Dynamic", nameEn: "Dynamic" });
    const plan = { regionId: region.body.data.id, partnerId, model: "BEES", variant: "SINGLE", otrPrice: 21_900_000, tenors: [12], rows: [{ downPayment: 0, installments: [1_500_000] }], isActive: true };
    expect((await admin.put(path).send(plan)).status).toBe(200);
    const findPlan = async () => (await request(app).get("/api/v1/public/pricing")).body.consumerFinancing.find((item: { partner: string }) => item.partner === partnerId);
    expect(await findPlan()).toMatchObject({ partnerName: name });

    const newName = `${RUN} Credit`;
    expect((await admin.patch(`${path}/partners/${partnerId}`).send({ name: newName, isActive: true })).status).toBe(200);
    expect(await findPlan()).toMatchObject({ partnerName: newName });
    expect((await admin.patch(`${path}/partners/${partnerId}`).send({ name: newName, isActive: false })).status).toBe(200);
    expect(await findPlan()).toBeUndefined();
    expect(await prisma.consumerFinancing.count({ where: { partnerId } })).toBe(1);
  });

  it("copies schemes to another region and variants, with safe skip and explicit replace", async () => {
    const path = "/api/v1/admin/pricing/consumer-financing";
    const region = await admin.post("/api/v1/admin/pricing/regions").send({ slug: `${RUN}-copy`, nameId: "Copy test", nameEn: "Copy test" });
    expect(region.status).toBe(201);
    const destinationId = region.body.data.id;
    const base = { regionId, partnerId: "WOM", isActive: false, otrPrice: 31_200_000, tenors: [12, 36], rows: [{ downPayment: 0, payableDownPayment: 0, installments: [1_500_000, 950_000] }], noteId: "Source note", termsId: "Source terms" };
    const first = await admin.put(path).send({ ...base, model: "ATHENA", variant: "REGULAR" });
    const second = await admin.put(path).send({ ...base, model: "VICTORY", variant: "EXTENDED" });
    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    type Source = { id: string; updatedAt: string; model: string; variant: string };
    const from = (source: Source, model = source.model, variant = source.variant) =>
      ({ sourceId: source.id, sourceUpdatedAt: source.updatedAt, model, variant, targetUpdatedAt: null });
    const requestBody = { regionId: destinationId, policy: "skip", copyNotes: false, copyTerms: false };
    const bulk = await admin.post(`${path}/copy`).send({ ...requestBody, targets: [from(first.body.data), from(second.body.data)] });
    expect(bulk.status, JSON.stringify(bulk.body)).toBe(200);
    expect(bulk.body.data).toEqual({ created: 2, replaced: 0, skipped: 0 });
    const destination = await prisma.consumerFinancing.findFirstOrThrow({ where: { regionId: destinationId, model: "ATHENA", variant: "REGULAR" } });
    expect(destination).toMatchObject({ otrPrice: base.otrPrice, tenors: base.tenors, rows: base.rows, noteId: null, termsId: null, isActive: false });

    const extra = from(first.body.data, "ATHENA", "EXTENDED");
    const repeated = await admin.post(`${path}/copy`).send({ ...requestBody, targets: [from(first.body.data), extra] });
    expect(repeated.body.data).toEqual({ created: 1, replaced: 0, skipped: 1 });
    const conflictCopy = await admin.post(`${path}/copy`).send({ ...requestBody, policy: "replace", targets: [from(first.body.data, "TANK", "SINGLE"), from(first.body.data)] });
    expect(conflictCopy.status).toBe(409);
    expect(await prisma.consumerFinancing.count({ where: { regionId: destinationId, model: "TANK" } })).toBe(0);

    const updated = await admin.put(path).send({ ...base, regionId: destinationId, model: "ATHENA", variant: "REGULAR", isActive: true, otrPrice: 32_000_000, noteId: "Destination note", termsId: "Destination terms" });
    expect(updated.status).toBe(200);
    const replacement = await admin.post(`${path}/copy`).send({
      ...requestBody, policy: "replace", copyTerms: true, targets: [{ ...from(first.body.data), targetUpdatedAt: updated.body.data.updatedAt }],
    });
    expect(replacement.status, JSON.stringify(replacement.body)).toBe(200);
    expect(replacement.body.data).toEqual({ created: 0, replaced: 1, skipped: 0 });
    expect(await prisma.consumerFinancing.findUnique({ where: { id: destination.id } })).toMatchObject({
      otrPrice: base.otrPrice, noteId: "Destination note", termsId: "Source terms", isActive: true,
    });
  });

  it("deletes the test region and scheme (cascade)", async () => {
    const r = await admin.delete(`/api/v1/admin/pricing/regions/${regionId}`);
    expect(r.status).toBe(200);
    const s = await admin.delete(`/api/v1/admin/pricing/schemes/${schemeId}`);
    expect(s.status).toBe(200);
    expect(await prisma.priceEntry.count({ where: { regionId } })).toBe(0);
    expect(await prisma.consumerFinancing.count({ where: { regionId } })).toBe(0);
  });
});

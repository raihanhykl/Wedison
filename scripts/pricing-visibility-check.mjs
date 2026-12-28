#!/usr/bin/env node
/**
 * Memastikan saklar admin "Show prices on the website" benar-benar berlaku di SELURUH situs.
 * Merayapi semua URL di sitemap + llms.txt + API publik, lalu memeriksa HTML mentah (termasuk
 * metadata, JSON-LD, dan data React di source), bukan hanya teks yang terlihat.
 *
 *   node scripts/pricing-visibility-check.mjs http://127.0.0.1:3000 hidden
 *   node scripts/pricing-visibility-check.mjs http://127.0.0.1:3000 visible
 *
 * Konten yang ditulis bebas (artikel, berita, teaser, caption Instagram di Media Center) hanya diberi
 * PERINGATAN: saklar tidak mengubah tulisan editor. Karier dilewati (nominal di sana adalah gaji). Exit 1 bila ada kegagalan.
 */
const base = (process.argv[2] ?? "http://127.0.0.1:3000").replace(/\/+$/, "");
const mode = process.argv[3];
if (!["hidden", "visible"].includes(mode)) {
  console.error("Pakai: pricing-visibility-check.mjs <base-url> hidden|visible");
  process.exit(2);
}

const LEAKS = {
  "nominal rupiah": /\bRp\.?[\s\u00a0]*\d[\d.,]*/i,
  "nominal singkat": /\b\d+(?:[.,]\d+)?[\s\u00a0]*(?:jt|juta|rb|ribu)\b/i,
  "field harga": /\\?"(?:netPrice|otrPrice|dailyFee|downPayment|installments?\d*|unitPrice|monthlyFee|lowPrice|highPrice|tariff)\\?":(?!null)/,
  "schema AggregateOffer": /AggregateOffer/,
  "section harga": /id="(?:harga|hitung)"|#hitung/,
  "ajakan lihat harga": /lihat harga|(?:check|see) prices/i,
  "kunci kamus harga": /pricing\.(?:title|region|financing|summary|cta)|baas\.calc\.|supercharge\.how\.tariff|@noPrice/,
};
const CMS = /\/(?:articles|media-center\/news|showroom)\/[^/]+\/$/;
// Indeks Media Center memuat caption Instagram (diambil langsung bila API mati, mis. di CI). Hanya nominal
// di teksnya yang ditoleransi; kebocoran struktural (field harga, schema, kunci kamus) tetap gagal.
const CAPTIONS = /^\/(?:id|en)\/media-center\/$/;
const isEditorial = (path, leak) => CMS.test(path) || (CAPTIONS.test(path) && leak.startsWith("nominal"));
const SKIP = /\/career\//;
// Saat harga tampil, halaman-halaman ini wajib memuat nominal.
const MUST_SHOW = /^\/(?:id|en)\/(?:products\/(?:[^/]+\/)?|baas\/|super-charge\/)?$/;

let failures = 0;
let warnings = 0;
const fail = (m) => (failures++, console.log(`  ✗ ${m}`));
const warn = (m) => (warnings++, console.log(`  ! ${m}`));
const get = async (path) => {
  const res = await fetch(base + path, { signal: AbortSignal.timeout(30_000) });
  return { status: res.status, body: await res.text() };
};
const context = (s, m) => s.slice(Math.max(0, m.index - 50), m.index + m[0].length + 30).replace(/\s+/g, " ");

const sitemap = await get("/sitemap.xml");
const paths = [...new Set([...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname))].filter((p) => !SKIP.test(p));
if (paths.length < 20) fail(`sitemap hanya berisi ${paths.length} URL`);
paths.push("/llms.txt");

const queue = [...paths];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let path; (path = queue.shift()); ) {
      const { status, body } = await get(path);
      if (status !== 200) fail(`${path}: status ${status}`);
      if (mode === "visible") {
        if ((MUST_SHOW.test(path) || path === "/llms.txt") && !LEAKS["nominal rupiah"].test(body)) fail(`${path}: harga tidak tampil`);
        if (/@noPrice/.test(body)) fail(`${path}: kunci @noPrice ikut terkirim`);
        continue;
      }
      for (const [name, re] of Object.entries(LEAKS)) {
        const m = re.exec(body);
        if (m) (isEditorial(path, name) ? warn : fail)(`${path}: ${name} → "${context(body, m)}"`);
      }
    }
  }),
);

const api = await get("/api/v1/public/pricing/");
// Backend mati (CI) = tidak ada data harga yang keluar, jadi tetap lolos.
if (mode === "hidden" && api.status < 500 && api.body !== '{"visible":false}') fail(`API publik masih mengirim data: ${api.body.slice(0, 80)}`);
if (mode === "visible" && !/"netPrice":\d/.test(api.body)) fail("API publik tidak mengirim harga");

console.log(`\n${paths.length} URL diperiksa (mode ${mode}): ${failures} gagal, ${warnings} peringatan konten CMS`);
process.exit(failures ? 1 : 0);

import type { PublicPricing } from "@/lib/pricing/types";

// Saklar program Wedison Ojol (/ojol) — satu-satunya tempat untuk menyembunyikan/menampilkan.
//
// `active: false` = program disembunyikan total, kodenya tetap disimpan:
//   - /id/ojol/ & /en/ojol/ -> 404 (notFound) — page.tsx
//   - link "Wedison Ojol" hilang dari navbar & footer — components/nav/nav-config.ts
//   - /ojol keluar dari sitemap — app/sitemap.ts
//   - bagian "Wedison Ojol" hilang dari llms.txt — app/llms.txt/route.ts
//   - skema harga ber-audience "ojol" (Rent To Own) tidak tampil di situs — lib/cms/api.ts
//   - (manual) scripts/seo-check.mjs: tambahkan lagi "/id/ojol/" ke PAGES saat dinyalakan
//
// Yang TIDAK dihapus: komponen page (client.tsx, programs.ts), gambar public/ojol/*,
// teks kamus ojol.*, entri seo-strings "/ojol", dan data harga OJOL di admin.
//
// Bila harga situs sedang disembunyikan dari admin (Prices & Schemes), /ojol tetap 404 walau
// `active: true`, karena isinya harga. Tampilkan harga dulu, atau sembunyikan juga link menunya.
//
// Menyalakan lagi: ubah `active` jadi true (+ seo-check di atas), lalu deploy seperti biasa.
export const OJOL_PROGRAM = {
  active: false,
} as const;

export const isOjolActive = (): boolean => OJOL_PROGRAM.active;

export const OJOL_PATH = "/ojol";

/**
 * Buang skema harga ber-audience "ojol" (beserta entri & S&K-nya) dari snapshot harga publik
 * selama program disembunyikan, supaya tidak muncul di halaman produk, beranda, JSON-LD Offer,
 * maupun llms.txt. Data aslinya di admin tidak disentuh.
 */
export function withoutHiddenOjolPricing(p: PublicPricing): PublicPricing {
  if (isOjolActive()) return p;
  const hidden = new Set(p.schemes.filter((s) => s.audience === "ojol").map((s) => s.slug));
  if (hidden.size === 0) return p;
  return {
    ...p,
    schemes: p.schemes.filter((s) => !hidden.has(s.slug)),
    entries: p.entries.filter((e) => !hidden.has(e.scheme)),
    terms: p.terms.filter((t) => !hidden.has(t.scheme)),
  };
}

/** Prefix kunci kamus khusus program ojol (teks page /ojol, deskripsi menu, label harga). */
const OJOL_DICTIONARY_PREFIXES = ["ojol.", "nav.ojol.", "pricing.audience.ojol"];

/**
 * Kamus dikirim utuh ke client di setiap halaman (layout [locale]). Selama program
 * disembunyikan, kunci ojol dibuang supaya teksnya tidak ikut terbaca di source HTML.
 * Teks aslinya tetap ada di dictionaries/*.tsx.
 */
export function withoutHiddenOjolCopy<T extends Record<string, unknown>>(dictionary: T): T {
  if (isOjolActive()) return dictionary;
  return Object.fromEntries(
    Object.entries(dictionary).filter(([key]) => !OJOL_DICTIONARY_PREFIXES.some((p) => key.startsWith(p))),
  ) as T;
}

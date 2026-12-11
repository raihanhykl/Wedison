// Katalog model motor Wedison — SATU sumber untuk daftar model di seluruh situs: navbar,
// footer, /products, Bandingkan, kartu landing, Pricing, JSON-LD, sitemap.
// Data murni (tanpa React, tanpa server-only) → aman diimpor dari server maupun client.
//
// Menambah model baru:
//   1. Tambahkan id di ALL_PRODUCT_IDS + entri di PRODUCTS dengan `launched: false`.
//   2. Buat src/app/[locale]/products/<id>/page.tsx, kunci kamus `<id>.*`, aset public/<id>/.
//   3. Tambah nilai enum ProductModel di server (Prisma + zod pricing) bila model punya harga.
//   4. Setelah aset, spesifikasi, dan copy final → ubah `launched` jadi true.
//
// `launched: false` = halaman tetap bisa dibuka lewat URL langsung (untuk review internal)
// tetapi noindex, tidak masuk sitemap, dan tidak ditautkan dari navbar/footer/landing/
// /products/Bandingkan. Admin Pricing selalu menampilkan semua model agar harga bisa diisi
// sebelum peluncuran.

/** Urutan = urutan tampil (navbar, /products, Bandingkan): model satu keluarga berdampingan. */
export const ALL_PRODUCT_IDS = ["bees", "bees-pro", "athena", "victory", "tank", "edpower"] as const;
export type ProductId = (typeof ALL_PRODUCT_IDS)[number];

/** Nilai enum `ProductModel` di Prisma / API admin. */
export type ProductModelEnum = "BEES" | "BEES_PRO" | "ATHENA" | "VICTORY" | "TANK" | "EDPOWER";

export type ProductMeta = {
  /** Nama model untuk kalimat ("Wedison Bees Pro"); judul display ada di kamus (`<id>.productPage.hero.title`). */
  name: string;
  enumKey: ProductModelEnum;
  /** Tampil publik (navbar, sitemap, dsb.). Lihat catatan di atas. */
  launched: boolean;
  /** Mendukung SuperCharge (memengaruhi section SuperCharge di halaman produk). */
  supercharge: boolean;
  /** Buku panduan PDF tersedia di public/user-manual/. */
  manual: boolean;
};

export const PRODUCTS: Record<ProductId, ProductMeta> = {
  bees: { name: "Bees", enumKey: "BEES", launched: true, supercharge: false, manual: true },
  "bees-pro": { name: "Bees Pro", enumKey: "BEES_PRO", launched: true, supercharge: true, manual: false },
  athena: { name: "Athena", enumKey: "ATHENA", launched: true, supercharge: true, manual: true },
  victory: { name: "Victory", enumKey: "VICTORY", launched: true, supercharge: true, manual: true },
  tank: { name: "Tank", enumKey: "TANK", launched: true, supercharge: true, manual: false },
  edpower: { name: "EdPower", enumKey: "EDPOWER", launched: true, supercharge: true, manual: true },
};

/** Model yang sudah diluncurkan (publik), urut tampil. */
export const LIVE_PRODUCT_IDS: ProductId[] = ALL_PRODUCT_IDS.filter((id) => PRODUCTS[id].launched);

export function isProductId(v: string | null | undefined): v is ProductId {
  return (ALL_PRODUCT_IDS as readonly string[]).includes(v ?? "");
}

/** Revisi foto dengan hero berlatar terang dan kolom teks terpisah. */
export const PRODUCT_PHOTO_REVISIONS: Partial<Record<ProductId, string>> = {
  bees: "2",
  athena: "2",
  victory: "2",
  edpower: "2",
};

export function isLaunched(id: string): boolean {
  return isProductId(id) && PRODUCTS[id].launched;
}

export const PRODUCT_NAMES = Object.fromEntries(ALL_PRODUCT_IDS.map((id) => [id, PRODUCTS[id].name])) as Record<ProductId, string>;

export const LIVE_SUPERCHARGE_PRODUCT_IDS = LIVE_PRODUCT_IDS.filter((id) => PRODUCTS[id].supercharge);

export function formatProductNames(ids: readonly ProductId[], locale: "id" | "en"): string {
  return new Intl.ListFormat(locale).format(ids.map((id) => PRODUCT_NAMES[id]));
}

/** "BEES_PRO" → "bees-pro" (bentuk yang dipakai API publik & URL). */
export function productIdFromEnum(v: string): ProductId | null {
  const id = v.toLowerCase().replace(/_/g, "-");
  return isProductId(id) ? id : null;
}

/** Path publik yang hanya boleh diindeks setelah model diluncurkan (dipakai sitemap). */
export function isUnlaunchedProductPath(path: string): boolean {
  const m = /^\/products\/([^/]+)\/?$/.exec(path);
  return !!m && isProductId(m[1]) && !PRODUCTS[m[1]].launched;
}

/** Jumlah model publik dalam kata (untuk copy "Empat model ..."). */
export function liveCountWord(locale: "id" | "en"): string {
  const n = LIVE_PRODUCT_IDS.length;
  const id = ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan"];
  const en = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight"];
  return (locale === "en" ? en : id)[n] ?? String(n);
}

/** Ganti "{count}" (selalu di awal kalimat) dengan jumlah model publik: "Empat model ..." / "Four models ...". */
export function withLiveCount(text: string, locale: "id" | "en"): string {
  const w = liveCountWord(locale);
  return text.replace("{count}", w.charAt(0).toUpperCase() + w.slice(1));
}

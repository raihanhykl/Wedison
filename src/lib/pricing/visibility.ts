// Teks situs saat harga disembunyikan dari admin (Prices & Schemes › "Show prices on the website").
// Status saklarnya dibaca di server lewat getPricing() / arePricesVisible() (lib/cms/api.ts);
// file ini hanya mengurus kamus & SEO, murni tanpa React.

/**
 * Varian teks tanpa harga, ditulis tepat di bawah teks aslinya di kamus:
 *   "baas.included.2.title": "Insentif pengisian Rp 2.000.000",
 *   "baas.included.2.title@noPrice": "Insentif pengisian daya",
 * Harga tampil -> varian dibuang. Harga disembunyikan -> varian menggantikan teks asli.
 */
const NO_PRICE_SUFFIX = "@noPrice";

/** Kunci yang hanya dipakai komponen harga: dibuang seluruhnya saat harga disembunyikan. */
const PRICE_ONLY_PREFIXES = ["pricing.", "baas.calc.", "baas.hero.stat.daily", "supercharge.how.tariff", "ojol."];

/**
 * Kamus dikirim utuh ke browser di setiap halaman, jadi teks berharga harus dibuang di sini;
 * tidak merender komponennya saja belum cukup (angkanya masih terbaca di source HTML).
 */
export function withPricingCopy<T extends Record<string, unknown>>(dictionary: T, visible: boolean): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(dictionary)) {
    if (key.endsWith(NO_PRICE_SUFFIX)) continue;
    if (visible) out[key] = value;
    else if (!PRICE_ONLY_PREFIXES.some((p) => key.startsWith(p))) out[key] = dictionary[key + NO_PRICE_SUFFIX] ?? value;
  }
  return out as T;
}

/** Kata kunci SEO yang menjanjikan harga ("harga bees pro", "tank electric scooter price"). */
export const isPriceKeyword = (keyword: string): boolean => /\b(harga|prices?|pricing)\b/i.test(keyword);

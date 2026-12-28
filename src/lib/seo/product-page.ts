// JSON-LD halaman produk (Product + Motorcycle + BreadcrumbList) dari kamus spesifikasi,
// dipanggil di Server Component page.tsx tiap model. Nilai spesifikasi diambil apa adanya
// dari kamus (sumber yang sama dengan tabel Bandingkan) agar schema = konten halaman.
import "server-only";
import type { Locale } from "@/app/lib/locale";
import { localeSeo } from "@/app/lib/seo-strings";
import { dictText, loadDictionary } from "./dictionary";
import { breadcrumbSchema, productSchema, type JsonLdObject } from "./schema";
import type { PublicPricing } from "@/lib/pricing/types";
import { purchaseRange, regionsWithPrices, pick } from "@/lib/pricing/select";
import { paintNames } from "@/lib/product-paints";

import { LIVE_PRODUCT_IDS, PRODUCT_NAMES, type ProductId } from "@/lib/products/catalog";

/** Model publik (untuk ItemList /products). Model yang belum diluncurkan tidak didaftarkan. */
export const PRODUCT_IDS = LIVE_PRODUCT_IDS;
export { PRODUCT_NAMES, type ProductId };

const SPEC_KEYS: [category: string, key: string][] = [
  ["engine", "motorType"],
  ["engine", "motorPower"],
  ["engine", "topSpeed"],
  ["battery", "batteryType"],
  ["battery", "batteryCapacity"],
  ["battery", "voltage"],
  ["battery", "chargingTimeSuperCharge"],
  ["battery", "chargingTimeHome"],
  ["battery", "range"],
  ["dimension", "weight"],
  ["dimension", "seatHeight"],
];

export function productsBreadcrumb(locale: Locale) {
  return [
    { name: locale === "en" ? "Home" : "Beranda", path: "/" },
    { name: locale === "en" ? "Electric Motorcycles" : "Motor Listrik", path: "/products" },
  ];
}

export async function productPageJsonLd(locale: Locale, id: ProductId, pricing: PublicPricing | null): Promise<JsonLdObject[]> {
  const dict = await loadDictionary(locale);
  const path = `/products/${id}`;
  const seo = localeSeo(path, locale, pricing !== null)!;

  const specs = SPEC_KEYS.map(([cat, key]) => ({
    label: dictText(dict, `specs.category.${cat}.${key}`),
    value: dictText(dict, `${id}.specs.${cat}.${key}`),
  })).filter((s) => s.label && s.value && s.value !== "-");

  const topSpeed = parseInt(dictText(dict, `${id}.specs.engine.topSpeed`), 10);
  const range = pricing ? purchaseRange(pricing, id) : null;
  const offers = pricing && range
    ? {
        ...range,
        validUntil: pricing.terms.find((t) => t.scheme === "purchase" && t.validUntil)?.validUntil ?? null,
        areas: [...regionsWithPrices(pricing, id)].map((slug) => pick(pricing.regions.find((r) => r.slug === slug)?.name ?? null, locale)).filter(Boolean),
      }
    : undefined;

  return [
    productSchema({
      locale,
      path,
      name: `Wedison ${PRODUCT_NAMES[id]}`,
      description: seo.description,
      images: [`/og/${id}.jpg`, `/${id}/${id}-product-hero.webp`, `/navbar-product/${id}.webp`],
      specs,
      topSpeedKmh: Number.isFinite(topSpeed) ? topSpeed : undefined,
      colors: paintNames(id, locale),
      offers,
    }),
    breadcrumbSchema(locale, [...productsBreadcrumb(locale), { name: PRODUCT_NAMES[id], path }]),
  ];
}

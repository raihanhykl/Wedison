// Harga BaaS — hanya server. Dipisah dari data.ts (yang ikut ke bundle browser) supaya angka
// fallback tidak terbawa ke file JS publik, termasuk saat harga disembunyikan dari admin.
import "server-only";
import type { PublicPricing } from "@/lib/pricing/types";
import { BAAS_ORDER, BAAS_PRODUCTS, type BaasModel, type BaasPlan, type ModelId } from "./data";

/** Fallback statis (kampanye Sep 2026). Sumber aktif: modul Pricing, lihat baasModelsFrom(). */
const FALLBACK_PRICES: Record<ModelId, Pick<BaasModel, "unitPrice" | "plans">> = {
  victory: {
    unitPrice: 22_000_000,
    plans: [
      { id: "standard", monthly: 390_000 },
      { id: "extended", monthly: 490_000 },
    ],
  },
  athena: { unitPrice: 24_000_000, plans: [{ id: "standard", monthly: 390_000 }] },
  edpower: { unitPrice: 33_000_000, plans: [{ id: "standard", monthly: 750_000 }] },
};

const fallbackModels = (): BaasModel[] => BAAS_ORDER.map((id) => ({ ...BAAS_PRODUCTS[id], ...FALLBACK_PRICES[id] }));

/**
 * Bangun daftar model BaaS dari snapshot modul Pricing (skema kind "baas"). Varian regular ->
 * paket "standard", extended -> "extended". Model tanpa baris harga di-skip; kalau snapshot tidak
 * punya skema BaaS sama sekali, pakai fallback statis.
 */
export function baasModelsFrom(pricing: PublicPricing): BaasModel[] {
  const schemes = pricing.schemes.filter((s) => s.kind === "baas").map((s) => s.slug);
  if (schemes.length === 0) return fallbackModels();
  const rows = pricing.entries.filter((e) => schemes.includes(e.scheme) && e.unitPrice != null && e.monthlyFee != null);
  const models = BAAS_ORDER.flatMap((id) => {
    const mine = rows.filter((e) => e.model === id);
    if (mine.length === 0) return [];
    const plans: BaasPlan[] = [];
    const std = mine.find((e) => e.variant === "regular" || e.variant === "single");
    const ext = mine.find((e) => e.variant === "extended");
    if (std) plans.push({ id: "standard", monthly: std.monthlyFee! });
    if (ext) plans.push({ id: "extended", monthly: ext.monthlyFee! });
    if (plans.length === 0) return [];
    return [{ ...BAAS_PRODUCTS[id], unitPrice: (std ?? ext)!.unitPrice!, plans }];
  });
  return models.length > 0 ? models : fallbackModels();
}

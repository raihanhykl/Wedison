import { z } from "zod";
import { prisma } from "../../lib/prisma.js";

/**
 * Saklar "tampilkan harga di situs" (Setting key "pricing_visibility").
 *
 * Sengaja TERPISAH dari "pricing_settings": form pengaturan mengirim seluruh objeknya, jadi tab
 * admin lama yang disimpan ulang bisa menyalakan harga lagi tanpa sengaja bila disatukan.
 *
 * Belum pernah diatur = tampil (perilaku sebelum saklar ini ada). Isi rusak = sembunyikan.
 */
export const PRICING_VISIBILITY_KEY = "pricing_visibility";

// Boolean ketat: "false" (string) atau 0 ditolak, bukan ditebak.
export const pricingVisibilitySchema = z.object({ visible: z.boolean() }).strict();

export async function isPricingVisible(): Promise<boolean> {
  const row = await prisma.setting.findUnique({ where: { key: PRICING_VISIBILITY_KEY } });
  if (!row) return true;
  const parsed = pricingVisibilitySchema.safeParse(row.value);
  return parsed.success && parsed.data.visible;
}

export async function savePricingVisibility(visible: boolean) {
  const value = { visible };
  await prisma.setting.upsert({
    where: { key: PRICING_VISIBILITY_KEY },
    update: { value },
    create: { key: PRICING_VISIBILITY_KEY, value },
  });
}

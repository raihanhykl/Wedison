import { z } from "zod";

export const MODEL = z.enum(["BEES", "BEES_PRO", "ATHENA", "VICTORY", "TANK", "EDPOWER"]);
export const VARIANT = z.enum(["SINGLE", "REGULAR", "EXTENDED"]);

const money = z.number().int().min(0).max(1_000_000_000);
const positiveMoney = money.min(1);
const optionalMoney = money.nullable().default(null);

const row = z.object({
  downPayment: money,
  promoDownPayment: optionalMoney,
  payableDownPayment: optionalMoney,
  downPaymentPercent: z.number().min(0).max(100).nullable().default(null),
  installments: z.array(positiveMoney).min(1).max(12),
});

const id = z.string().min(1).max(64);
const modelVariant = z.object({ model: MODEL, variant: VARIANT });
const validVariant = ({ model, variant }: z.infer<typeof modelVariant>) =>
  (model === "ATHENA" || model === "VICTORY") ? variant !== "SINGLE" : variant === "SINGLE";

export const financingPartnerSchema = z.object({
  name: z.string().trim().transform((name) => name.replace(/\s+/g, " ")).pipe(z.string().min(2).max(80)),
  isActive: z.boolean(),
});

export const copyConsumerFinancingSchema = z.object({
  regionId: id,
  policy: z.enum(["skip", "replace"]),
  copyNotes: z.boolean(),
  copyTerms: z.boolean(),
  targets: z.array(modelVariant.extend({
    sourceId: id,
    sourceUpdatedAt: z.string().datetime(),
    targetUpdatedAt: z.string().datetime().nullable(),
  }).refine(validVariant, { path: ["variant"], message: "Invalid battery variant for this model" })).min(1).max(200),
});

export const consumerFinancingSchema = modelVariant.extend({
  regionId: id,
  partnerId: id,
  otrPrice: positiveMoney,
  tenors: z.array(z.number().int().min(1).max(120)).min(1).max(12).refine(
    (terms) => terms.every((term, i) => i === 0 || term > terms[i - 1]),
    "Tenors must be unique and in ascending order",
  ),
  rows: z.array(row).min(1).max(30),
  noteId: z.string().trim().max(320).nullable().default(null),
  noteEn: z.string().trim().max(320).nullable().default(null),
  termsId: z.string().trim().max(1500).nullable().default(null),
  termsEn: z.string().trim().max(1500).nullable().default(null),
  isActive: z.boolean(),
}).superRefine(({ model, variant, tenors, rows }, ctx) => {
  if (!validVariant({ model, variant })) {
    ctx.addIssue({ code: "custom", path: ["variant"], message: "Invalid battery variant for this model" });
  }
  const downPayments = new Set<number>();
  rows.forEach((option, i) => {
    if (option.installments.length !== tenors.length) {
      ctx.addIssue({ code: "custom", path: ["rows", i, "installments"], message: "Enter an amount for each tenor" });
    }
    if (downPayments.has(option.downPayment)) {
      ctx.addIssue({ code: "custom", path: ["rows", i, "downPayment"], message: "Each DP must be unique" });
    }
    downPayments.add(option.downPayment);
  });
});

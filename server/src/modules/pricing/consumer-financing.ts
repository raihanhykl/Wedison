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

export const consumerFinancingSchema = z.object({
  regionId: z.string().min(1),
  partner: z.enum(["WOM", "AEON"]),
  model: MODEL,
  variant: VARIANT,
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
  const hasBatteryVariants = model === "ATHENA" || model === "VICTORY";
  if (hasBatteryVariants === (variant === "SINGLE")) {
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

"use client";

import { useState } from "react";
import { financingPartnerName } from "@/lib/pricing/financing";
import { pick, rupiah, variantLabel } from "@/lib/pricing/select";
import type { Locale } from "@/lib/pricing/select";
import type { ConsumerFinancing, PricingRegion } from "@/lib/pricing/types";
import { fill, PricingActions, PricingDetails, PricingSelect, type Translate } from "./pricing-controls";

export function ConsumerFinancingQuote({ plans, region, name, locale, t }: {
  plans: ConsumerFinancing[];
  region: PricingRegion;
  name: string;
  locale: Locale;
  t: Translate;
}) {
  const [chosenPartner, setPartner] = useState(plans[0].partner);
  const [variant, setVariant] = useState(plans[0].variant);
  const partners = new Map(plans.map((plan) => [plan.partner, financingPartnerName(plan)]));
  const partner = partners.has(chosenPartner) ? chosenPartner : plans[0].partner;
  const partnerPlans = plans.filter((plan) => plan.partner === partner);
  const plan = partnerPlans.find((option) => option.variant === variant) ?? partnerPlans[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 min-[375px]:grid-cols-2">
        <PricingSelect label={t("pricing.financing.partner")} value={partner} onChange={setPartner}>
          {[...partners].map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </PricingSelect>
        {partnerPlans.length > 1 && (
          <PricingSelect label={t("pricing.financing.variant")} value={plan.variant} onChange={(value) => setVariant(value as ConsumerFinancing["variant"])}>
            {partnerPlans.map(({ variant }) => <option key={variant} value={variant}>{t(`pricing.financing.variant.${variant}`)}</option>)}
          </PricingSelect>
        )}
      </div>
      <FinancingEstimate key={`${plan.partner}-${plan.variant}`} showVariant={partnerPlans.length === 1} {...{ plan, region, name, locale, t }} />
    </div>
  );
}

function FinancingEstimate({ plan, region, name, locale, t, showVariant }: {
  plan: ConsumerFinancing;
  region: PricingRegion;
  name: string;
  locale: Locale;
  t: Translate;
  showVariant: boolean;
}) {
  const rows = [...plan.rows].sort((a, b) => (a.payableDownPayment ?? a.downPayment) - (b.payableDownPayment ?? b.downPayment));
  const [dp, setDp] = useState(rows[0].downPayment);
  const [months, setMonths] = useState(plan.tenors.at(-1)!);
  const row = rows.find((option) => option.downPayment === dp) ?? rows[0];
  const payment = row.payableDownPayment ?? row.downPayment;
  const amount = row.installments[plan.tenors.indexOf(months)];
  const duration = (n: number) => fill(t("pricing.months"), { n: String(n) });
  const price = (n: number) => rupiah(n, locale);
  const note = pick(plan.note, locale);
  const terms = pick(plan.terms, locale);
  const variantName = plan.variant === "single" ? name : `${name} – ${variantLabel(plan.variant, locale)}`;
  const wa = fill(t("pricing.financing.whatsapp"), {
    model: variantName, partner: financingPartnerName(plan), region: pick(region.name, locale),
    dp: price(payment), term: duration(months), amount: price(amount),
  });

  return (
    <>
      <div className="grid grid-cols-1 gap-3 min-[375px]:grid-cols-2">
        <PricingSelect label={t("pricing.financing.dp")} value={row.downPayment} onChange={(value) => setDp(Number(value))}>
          {rows.map((option) => <option key={option.downPayment} value={option.downPayment}>{price(option.payableDownPayment ?? option.downPayment)}</option>)}
        </PricingSelect>
        <PricingSelect label={t("pricing.financing.tenor")} value={months} onChange={(value) => setMonths(Number(value))}>
          {plan.tenors.map((term) => <option key={term} value={term}>{duration(term)}</option>)}
        </PricingSelect>
      </div>

      <div className="rounded-xl bg-accent/60 px-4 py-4 sm:px-5">
        <p className="text-sm font-semibold">{t("pricing.financing.estimate")}</p>
        <p aria-live="polite" aria-atomic="true" className="mt-1 font-display text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
          {price(amount)} <span className="font-sans text-sm font-medium text-muted-foreground">{t("pricing.perMonth")}</span>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{fill(t("pricing.financing.summary"), { dp: price(payment), term: duration(months) })}</p>
        {showVariant && plan.variant !== "single" && <p className="mt-1 text-sm text-muted-foreground">{variantLabel(plan.variant, locale)}</p>}
      </div>
      <div className="space-y-1 text-sm text-muted-foreground">
        {note && <p>{note}</p>}
        <p>{t("pricing.financing.disclaimer")}</p>
      </div>
      <PricingActions {...{ t, region }} message={wa} finance />
      <PricingDetails label={t("pricing.financing.details")}>
        <dl className="space-y-1 pb-2 text-sm">
          <Detail label={t("pricing.financing.otr")} value={price(plan.otrPrice)} />
          {row.payableDownPayment != null && <Detail label={t("pricing.financing.baseDp")} value={price(row.downPayment)} />}
          {row.promoDownPayment != null && <Detail label={t("pricing.financing.promoDp")} value={price(row.promoDownPayment)} />}
          {row.downPaymentPercent != null && <Detail label={t("pricing.financing.dpPercent")} value={new Intl.NumberFormat(locale).format(row.downPaymentPercent) + "%"} />}
        </dl>
        {terms && <p className="whitespace-pre-line pb-3 text-sm leading-relaxed text-muted-foreground">{terms}</p>}
      </PricingDetails>
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="flex flex-wrap justify-between gap-x-3"><dt className="text-muted-foreground">{label}</dt><dd className="font-medium tabular-nums">{value}</dd></div>;
}

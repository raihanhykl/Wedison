"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/app/lib/language-context";
import type { PriceEntry, PricingRegion, PricingScheme, ProductId, PublicPricing } from "@/lib/pricing/types";
import type { Locale } from "@/lib/pricing/select";
import {
  PRODUCT_NAMES, defaultRegion, entriesFor, formatValidDate, pick, pickList, rupiah, rupiahShort,
  schemesFor, sortedRegions, superchargeTariff, termsFor, variantLabel,
} from "@/lib/pricing/select";
import { ConsumerFinancingQuote } from "./consumer-financing";
import { fill, PricingActions, PricingDetails, PricingSelect, type Translate } from "./pricing-controls";

const FINANCING = "consumer-financing:b2c";

export function PricingSection({ model, pricing }: { model: ProductId; pricing: PublicPricing }) {
  const { t, language } = useLanguage();
  const locale = language === "en" ? "en" : "id";
  const name = PRODUCT_NAMES[model];
  const regions = sortedRegions(pricing);
  const [regionSlug, setRegionSlug] = useState(() => defaultRegion(pricing)?.slug ?? "");
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const paymentSelect = useRef<HTMLSelectElement>(null);
  const region = regions.find((r) => r.slug === regionSlug) ?? regions[0];
  if (!region) return null;

  const schemes = schemesFor(pricing, region.slug, model);
  const cash = schemes.find((s) => s.kind === "purchase" && s.audience === "all");
  const financing = (pricing.consumerFinancing ?? []).filter((plan) => plan.model === model);
  const availablePlans = financing.filter((plan) => plan.region === region.slug);
  const scheme = schemes.find((s) => s.slug === paymentMethod) ?? cash ?? schemes[0];
  const selected = (financing.length > 0 && paymentMethod === FINANCING) || (!scheme && availablePlans.length > 0)
    ? FINANCING
    : scheme?.slug ?? "";
  const creditSelected = selected === FINANCING;
  const message = fill(t("pricing.whatsappMessage"), {
    model: name,
    scheme: creditSelected ? t("pricing.financing.method") : scheme ? pick(scheme.name, locale) : t("pricing.title").replace("{model}", name),
    region: pick(region.name, locale),
  });
  const areaDetails = pick(region.coverage, locale);

  return (
    <section id="harga" aria-labelledby="pricing-heading" className="scroll-mt-20 border-y border-border bg-muted/40 py-12 sm:py-16">
      <div className="main-container grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-14">
        <div className="min-w-0">
          <h2 id="pricing-heading" className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {fill(t("pricing.title"), { model: name })}
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-3 min-[375px]:grid-cols-2 lg:max-w-xs lg:grid-cols-1">
            <PricingSelect label={t("pricing.region")} value={region.slug} onChange={setRegionSlug}>
              {regions.map((r) => <option key={r.slug} value={r.slug}>{pick(r.name, locale)}</option>)}
            </PricingSelect>

            {(schemes.length > 0 || financing.length > 0) && (
              <PricingSelect label={t("pricing.paymentMethod")} value={selected} onChange={setPaymentMethod} selectRef={paymentSelect}>
                {!selected && <option value="" disabled>{t("pricing.chooseMethod")}</option>}
                {cash && <option value={cash.slug}>{pick(cash.name, locale)}</option>}
                {financing.length > 0 && <option value={FINANCING}>{t("pricing.financing.method")}</option>}
                {schemes.filter((s) => s !== cash).map((s) => <option key={s.slug} value={s.slug}>{pick(s.name, locale)}</option>)}
              </PricingSelect>
            )}
          </div>
          {availablePlans.length > 0 && !creditSelected && (
            <button
              type="button"
              onClick={() => {
                setPaymentMethod(FINANCING);
                paymentSelect.current?.focus();
              }}
              className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm text-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("pricing.financing.open")} <ArrowUpRight aria-hidden className="size-4" />
            </button>
          )}
        </div>

        <div className="min-w-0 space-y-2">
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
            {creditSelected && availablePlans.length > 0 ? (
              <ConsumerFinancingQuote key={region.slug} plans={availablePlans} {...{ region, name, locale, t }} />
            ) : !creditSelected && scheme ? (
              <SchemeQuote key={`${region.slug}-${scheme.slug}`} {...{ pricing, model, region, scheme, locale, message, t }} />
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {fill(t(creditSelected ? "pricing.financing.unavailable" : "pricing.contactSales.title"), { region: pick(region.name, locale) })}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {fill(t(creditSelected ? "pricing.financing.askSales" : "pricing.contactSales.desc"), { region: pick(region.name, locale) })}
                  </p>
                </div>
                <PricingActions {...{ t, region, message }} finance={creditSelected} />
              </div>
            )}
          </div>
          {areaDetails && <p className="px-1 text-xs leading-relaxed text-muted-foreground">{areaDetails}</p>}
          {!creditSelected && <SummaryTable {...{ model, pricing, locale, t }} />}
        </div>
      </div>
    </section>
  );
}

function SchemeQuote({ pricing, model, region, scheme, locale, message, t }: {
  pricing: PublicPricing;
  model: ProductId;
  region: PricingRegion;
  scheme: PricingScheme;
  locale: Locale;
  message: string;
  t: Translate;
}) {
  const entries = entriesFor(pricing, region.slug, scheme.slug, model);
  const terms = termsFor(pricing, region.slug, scheme.slug);
  const included = pickList(terms?.included, locale);
  const conditions = pickList(terms?.terms, locale);
  const tariff = superchargeTariff(pricing, model);
  const { supercharge, referral } = pricing.settings;
  const showReferral = referral.enabled && referral.regionSlugs.includes(region.slug);
  const disclaimer = locale === "en" ? pricing.settings.disclaimerEn : pricing.settings.disclaimerId;
  const validFrom = terms?.validFrom ? fill(t("pricing.validFrom"), { date: formatValidDate(terms.validFrom, locale) }) : "";
  const validUntil = terms?.validUntil ? fill(t("pricing.validUntil"), { date: formatValidDate(terms.validUntil, locale) }) : "";
  const note = pick(terms?.note, locale);
  const tagline = pick(scheme.tagline, locale);
  const description = pick(scheme.description, locale);
  const showDetails = Boolean(description || tagline || included.length || conditions.length || terms?.partners.length || validFrom || validUntil || note || tariff != null || showReferral || disclaimer);
  const priceLabel = scheme.kind === "purchase" ? pick(region.priceLabel, locale) || fill(t("pricing.otrRegion"), { region: pick(region.name, locale) }) : "";
  const audience = scheme.audience !== "all" ? t(`pricing.audience.${scheme.audience}`) : null;

  return (
    <div className="space-y-4">
      {(priceLabel || audience) && <p className="text-sm font-semibold text-muted-foreground">{[priceLabel, audience].filter(Boolean).join(" · ")}</p>}
      <div className="divide-y divide-border">
        {entries.map((entry) => <PriceRow key={entry.variant} {...{ entry, scheme, locale, t }} />)}
      </div>

      <PricingActions {...{ t, region, message }} />

      {showDetails && (
        <PricingDetails label={t("pricing.details")}>
          <div className="space-y-3 pb-2 text-sm leading-relaxed text-muted-foreground">
            {(tagline || description) && (
              <div>
                {tagline && <p className="font-semibold text-foreground">{tagline}</p>}
                {description && <p>{description}</p>}
              </div>
            )}
            {included.length > 0 && <DetailsList label={t("pricing.included")} items={included} />}
            {conditions.length > 0 && <DetailsList label={t("pricing.terms")} items={conditions} />}
            {terms && terms.partners.length > 0 && <p><strong className="text-foreground">{t("pricing.partners")}</strong> · {terms.partners.join(", ")}</p>}
            {tariff != null && (
              <p><strong className="text-foreground">{t("pricing.supercharge.label")}</strong>{" "}
                {rupiah(tariff, locale)} {locale === "en" ? supercharge.unitEn : supercharge.unitId}{" "}
                {locale === "en" ? supercharge.noteEn : supercharge.noteId}
              </p>
            )}
            {showReferral && (
              <p><strong className="text-foreground">{locale === "en" ? referral.titleEn : referral.titleId}</strong>{" "}
                {rupiah(referral.amount, locale)}. {locale === "en" ? referral.descriptionEn : referral.descriptionId}
              </p>
            )}
            {(validFrom || validUntil || note) && <p>{[[validFrom, validUntil].filter(Boolean).join(" "), note].filter(Boolean).join(" · ")}</p>}
            {disclaimer && <p>{disclaimer}</p>}
          </div>
        </PricingDetails>
      )}
    </div>
  );
}

function DetailsList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="font-semibold text-foreground">{label}</p>
      <ul className="list-disc pl-5">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
    </div>
  );
}

function PriceRow({ entry, scheme, locale, t }: { entry: PriceEntry; scheme: PricingScheme; locale: Locale; t: Translate }) {
  const { kind } = scheme;
  const price = (n: number) => rupiah(n, locale);
  const isRent = kind === "rental" || kind === "rent_to_own";
  const primary = kind === "purchase" ? entry.netPrice ?? entry.otrPrice
    : isRent ? entry.dailyFee
    : kind === "baas" ? entry.unitPrice
    : entry.installment36 ?? entry.installment24;
  const suffix = isRent ? t("pricing.perDay") : kind === "b2b_credit" ? t("pricing.perMonth") : "";
  const facts = [
    isRent && entry.downPayment != null ? `${t("pricing.downPayment")} ${price(entry.downPayment)}` : "",
    isRent && entry.termMonths != null ? fill(t("pricing.months"), { n: String(entry.termMonths) }) : "",
    isRent ? t(`pricing.ownership.${kind}`) : "",
    kind === "b2b_credit" && primary != null ? fill(t("pricing.months"), { n: entry.installment36 != null ? "36" : "24" }) : "",
    kind === "b2b_credit" && entry.installment36 != null && entry.installment24 != null ? `${t("pricing.installment24")} ${price(entry.installment24)}${t("pricing.perMonth")}` : "",
    kind === "b2b_credit" && entry.otrPrice != null ? `${t("pricing.otr")} ${price(entry.otrPrice)}` : "",
    kind === "baas" ? t("pricing.unitPrice") : "",
    kind === "baas" && entry.monthlyFee != null ? `${t("pricing.monthlyFee")} ${price(entry.monthlyFee)}${t("pricing.perMonth")}` : "",
    pick(entry.note, locale),
  ].filter(Boolean);

  return (
    <div className="py-3 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-semibold">{entry.variant === "single" ? PRODUCT_NAMES[entry.model] : variantLabel(entry.variant, locale)}</h3>
        {primary != null && (
          <p className="font-display text-2xl font-bold tracking-tight tabular-nums sm:text-[1.75rem]">
            {price(primary)}{suffix && <span className="ml-1 font-sans text-sm font-medium text-muted-foreground">{suffix}</span>}
          </p>
        )}
      </div>
      {kind === "purchase" && entry.netPrice != null && (
        <div className="flex flex-wrap gap-x-3 text-sm min-[420px]:justify-end">
          {entry.otrPrice != null && entry.otrPrice !== entry.netPrice && <s className="text-muted-foreground tabular-nums">{price(entry.otrPrice)}</s>}
          {entry.discount != null && entry.discount > 0 && <span className="font-semibold text-primary">{fill(t("pricing.save"), { amount: rupiahShort(entry.discount, locale) })}</span>}
        </div>
      )}
      {facts.length > 0 && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{facts.join(" · ")}</p>}
    </div>
  );
}

function SummaryTable({ model, pricing, locale, t }: { model: ProductId; pricing: PublicPricing; locale: Locale; t: Translate }) {
  const rows = sortedRegions(pricing).flatMap((region) =>
    schemesFor(pricing, region.slug, model).flatMap((scheme) =>
      entriesFor(pricing, region.slug, scheme.slug, model).map((entry) => {
        const price =
          scheme.kind === "purchase" && entry.netPrice != null ? rupiah(entry.netPrice, locale)
          : (scheme.kind === "rent_to_own" || scheme.kind === "rental") && entry.dailyFee != null ? `${rupiah(entry.dailyFee, locale)}${t("pricing.perDay")}`
          : scheme.kind === "b2b_credit" && (entry.installment36 ?? entry.installment24) != null ? `${rupiah((entry.installment36 ?? entry.installment24)!, locale)}${t("pricing.perMonth")}`
          : scheme.kind === "baas" && entry.unitPrice != null ? `${rupiah(entry.unitPrice, locale)} + ${entry.monthlyFee != null ? rupiah(entry.monthlyFee, locale) : "-"}${t("pricing.perMonth")}`
          : "-";
        return { key: `${region.slug}-${scheme.slug}-${entry.variant}`, region: pick(region.name, locale), scheme: pick(scheme.name, locale), variant: variantLabel(entry.variant, locale), price };
      }),
    ),
  );
  if (rows.length === 0) return null;

  return (
    <PricingDetails label={t("pricing.summary.compact")}>
      <div className="overflow-x-auto pb-2 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" tabIndex={0} role="region" aria-label={t("pricing.summary.compact")}>
        <table className="w-full min-w-[425px] text-left text-sm">
          <thead className="text-muted-foreground">
            <tr>{["region", "scheme", "variant", "price"].map((key) => <th key={key} scope="col" className="px-2 py-2 font-medium">{t(`pricing.summary.${key}`)}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key} className="border-t border-border">
                <td className="p-2">{row.region}</td>
                <td className="p-2">{row.scheme}</td>
                <td className="p-2">{row.variant}</td>
                <td className="p-2 tabular-nums">{row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="pb-2 text-xs text-muted-foreground">{t("pricing.summary.note")}</p>
    </PricingDetails>
  );
}

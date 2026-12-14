import { useId, type ReactNode, type Ref } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { BookingTrigger } from "@/components/booking/booking-trigger";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/seo/site";
import type { PricingRegion } from "@/lib/pricing/types";

export type Translate = (key: string) => string;

export const fill = (s: string, vars: Record<string, string>) =>
  Object.entries(vars).reduce((acc, [key, value]) => acc.replaceAll(`{${key}}`, value), s);

export function PricingSelect({ label, value, onChange, children, selectRef }: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  children: ReactNode;
  selectRef?: Ref<HTMLSelectElement>;
}) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}</label>
      <span className="relative block">
        <select
          id={id}
          ref={selectRef}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-11 w-full min-w-0 cursor-pointer appearance-none truncate rounded-lg border border-border bg-card py-2 pl-3 pr-8 text-base text-foreground outline-none hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring"
        >
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      </span>
    </div>
  );
}

export function PricingDetails({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group border-t border-border">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring marker:content-none [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown className="size-4 shrink-0 text-muted-foreground group-open:rotate-180" aria-hidden />
      </summary>
      {children}
    </details>
  );
}

export function PricingActions({ t, region, message, finance = false }: {
  t: Translate;
  region: PricingRegion;
  message: string;
  finance?: boolean;
}) {
  const href = region.salesWhatsapp
    ? `https://wa.me/${region.salesWhatsapp}?text=${encodeURIComponent(message)}`
    : whatsappUrl(message);
  const testRide = (
    <BookingTrigger asChild purpose="testRide" source="product-pricing">
      <Button size="lg" variant={finance ? "outline" : "default"} className="h-11 w-full sm:w-auto">
        {t("pricing.cta.testRide")}
      </Button>
    </BookingTrigger>
  );

  return (
    <div className="flex flex-wrap gap-2.5">
      {!finance && testRide}
      <Button asChild size="lg" variant={finance ? "default" : "outline"} className="h-auto min-h-11 w-full whitespace-normal py-2 text-center sm:w-auto">
        <a href={href} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="size-4" aria-hidden />
          {t(finance ? "pricing.financing.cta" : "pricing.cta.whatsapp")}
        </a>
      </Button>
      {finance && testRide}
    </div>
  );
}

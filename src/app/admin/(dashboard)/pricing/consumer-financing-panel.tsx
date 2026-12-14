"use client";

import { useId, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Save, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { AuditLine } from "@/components/admin/audit";
import { useCan } from "@/components/admin/providers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { api, errorMessage } from "@/lib/admin/api";
import {
  PRICING_MODEL_LABEL, PRICING_VARIANT_LABEL,
  type AdminConsumerFinancing, type PricingData, type PricingModel, type PricingVariant,
} from "@/lib/admin/types";
import { FINANCING_PARTNER_NAMES } from "@/lib/pricing/financing";
import type { FinancingPartner } from "@/lib/pricing/types";

type Scope = Pick<AdminConsumerFinancing, "regionId" | "partner" | "model" | "variant">;
const MODELS = Object.keys(PRICING_MODEL_LABEL) as PricingModel[];
const PARTNERS = Object.keys(FINANCING_PARTNER_NAMES) as FinancingPartner[];
const VARIANTS: PricingVariant[] = ["REGULAR", "EXTENDED"];
const variantsFor = (model: PricingModel): PricingVariant[] => model === "ATHENA" || model === "VICTORY" ? VARIANTS : ["SINGLE"];

export function ConsumerFinancingPanel({ data }: { data: PricingData }) {
  const [regionId, setRegion] = useState(() => (data.regions.find((r) => r.isDefault) ?? data.regions[0])?.id ?? "");
  const [partner, setPartner] = useState<FinancingPartner>("WOM");
  const [model, setModel] = useState<PricingModel>("BEES");
  const [battery, setBattery] = useState<PricingVariant>("REGULAR");
  const region = data.regions.find((r) => r.id === regionId) ?? data.regions[0];
  if (!region) return <p className="text-sm text-muted-foreground">Add a pricing region first.</p>;

  const variants = variantsFor(model);
  const variant = variants.includes(battery) ? battery : variants[0];
  const scope = { regionId: region.id, partner, model, variant };
  const saved = data.consumerFinancing?.find((plan) => plan.regionId === region.id && plan.partner === partner && plan.model === model && plan.variant === variant);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <ScopeSelect label="Region" value={region.id} onChange={setRegion}>
          {data.regions.map((r) => <option key={r.id} value={r.id}>{r.nameId}{!r.isActive ? " (hidden)" : ""}</option>)}
        </ScopeSelect>
        <ScopeSelect label="Financing partner" value={partner} onChange={(v) => setPartner(v as FinancingPartner)}>
          {PARTNERS.map((id) => <option key={id} value={id}>{FINANCING_PARTNER_NAMES[id]}</option>)}
        </ScopeSelect>
        <ScopeSelect label="Model" value={model} onChange={(v) => setModel(v as PricingModel)}>
          {MODELS.map((id) => <option key={id} value={id}>{PRICING_MODEL_LABEL[id]}</option>)}
        </ScopeSelect>
        <ScopeSelect label="Variant" value={variant} onChange={(v) => setBattery(v as PricingVariant)}>
          {variants.map((id) => <option key={id} value={id}>{PRICING_VARIANT_LABEL[id]}</option>)}
        </ScopeSelect>
      </div>
      <FinancingEditor key={`${region.id}-${partner}-${model}-${variant}-${saved?.updatedAt ?? ""}`} scope={scope} saved={saved} />
    </div>
  );
}

function ScopeSelect({ label, value, onChange, children }: {
  label: string; value: string; onChange: (value: string) => void; children: React.ReactNode;
}) {
  const id = useId();
  return (
    <div className="grid min-w-0 gap-1.5 text-sm font-medium">
      <label htmlFor={id}>{label}</label>
      <select id={id} className="h-10 min-w-0 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-2 focus-visible:outline-ring" value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </div>
  );
}

type DraftRow = {
  downPayment: string;
  promoDownPayment: string;
  payableDownPayment: string;
  downPaymentPercent: string;
  installments: string[];
};

const blankRow = (count: number): DraftRow => ({
  downPayment: "", promoDownPayment: "", payableDownPayment: "", downPaymentPercent: "", installments: Array<string>(count).fill(""),
});
const asInput = (value: number | null | undefined) => value == null ? "" : String(value);
const optionalNumber = (value: string) => value.trim() === "" ? null : Number(value);
const notes = [
  { key: "noteId", label: "Public note (ID)", maxLength: 320 },
  { key: "noteEn", label: "Public note (EN)", maxLength: 320 },
  { key: "termsId", label: "Financing terms (ID)", maxLength: 1500 },
  { key: "termsEn", label: "Financing terms (EN)", maxLength: 1500 },
] as const;

function FinancingEditor({ scope, saved }: { scope: Scope; saved?: AdminConsumerFinancing }) {
  const client = useQueryClient();
  const { write } = useCan("pricing");
  const [initial] = useState(() => {
    const tenors = saved?.tenors.map(String) ?? (scope.partner === "WOM" ? ["12", "18", "24", "30", "36"] : ["6", "12", "15", "18", "24"]);
    return {
      otrPrice: asInput(saved?.otrPrice),
      isActive: saved?.isActive ?? true,
      tenors,
      rows: saved?.rows.map((r): DraftRow => ({
        downPayment: asInput(r.downPayment), promoDownPayment: asInput(r.promoDownPayment),
        payableDownPayment: asInput(r.payableDownPayment), downPaymentPercent: asInput(r.downPaymentPercent),
        installments: r.installments.map(String),
      })) ?? [blankRow(tenors.length)],
      noteId: saved?.noteId ?? "", noteEn: saved?.noteEn ?? "", termsId: saved?.termsId ?? "", termsEn: saved?.termsEn ?? "",
    };
  });
  const [draft, setDraft] = useState(initial);
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial);
  const save = useMutation({
    mutationFn: () => api<{ data: AdminConsumerFinancing }>("/admin/pricing/consumer-financing", {
      method: "PUT",
      body: {
        ...scope, ...draft,
        otrPrice: Number(draft.otrPrice), tenors: draft.tenors.map(Number),
        rows: draft.rows.map((row) => ({
          downPayment: Number(row.downPayment),
          promoDownPayment: optionalNumber(row.promoDownPayment),
          payableDownPayment: optionalNumber(row.payableDownPayment),
          downPaymentPercent: optionalNumber(row.downPaymentPercent),
          installments: row.installments.map(Number),
        })),
      },
    }),
    onSuccess: ({ data }) => {
      client.setQueryData<PricingData>(["pricing"], (current) => current && ({
        ...current, consumerFinancing: [...(current.consumerFinancing ?? []).filter((plan) => plan.id !== data.id), data],
      }));
      toast.success("Consumer financing saved");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
  const editable = write && !save.isPending;
  const set = (patch: Partial<typeof draft>) => setDraft((current) => ({ ...current, ...patch }));
  const updateRow = (index: number, patch: Partial<DraftRow>) =>
    set({ rows: draft.rows.map((row, i) => i === index ? { ...row, ...patch } : row) });
  const aeon = scope.partner === "AEON";
  const showPromo = aeon || draft.rows.some((row) => row.promoDownPayment || row.payableDownPayment);
  const showPercent = !aeon || draft.rows.some((row) => row.downPaymentPercent);

  function changeTenor(index: number, value: string) {
    set({ tenors: draft.tenors.map((term, i) => i === index ? value : term) });
  }

  function removeTenor(index: number) {
    set({
      tenors: draft.tenors.filter((_, i) => i !== index),
      rows: draft.rows.map((row) => ({ ...row, installments: row.installments.filter((_, i) => i !== index) })),
    });
  }

  function addTenor() {
    set({
      tenors: [...draft.tenors, ""],
      rows: draft.rows.map((row) => ({ ...row, installments: [...row.installments, ""] })),
    });
  }

  return (
    <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); if (editable && dirty) save.mutate(); }}>
      {saved ? <AuditLine item={saved} /> : <p className="text-sm text-muted-foreground">There is no installment quote for this selection yet.</p>}
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <label className="grid gap-1.5 text-sm font-medium">
          Financing OTR (Rp)
          <AmountInput value={draft.otrPrice} onChange={(otrPrice) => set({ otrPrice })} required min={1} disabled={!editable} />
        </label>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium">
          <Switch checked={draft.isActive} onCheckedChange={(isActive) => set({ isActive })} disabled={!editable} />
          Show on product page
        </label>
      </div>
      <p className="text-sm text-muted-foreground">
        Enter amounts in rupiah and list tenors in ascending order.
        {showPromo && " Use the partner’s payable DP as quoted. An empty payable DP uses the original DP."}
      </p>
      <div className="overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label="Installment rates">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50 text-muted-foreground">
            <tr>
              <th scope="col" className="whitespace-nowrap p-2">Original DP</th>
              {showPromo && <><th scope="col" className="whitespace-nowrap p-2">DP promo</th><th scope="col" className="whitespace-nowrap p-2">DP due</th></>}
              {showPercent && <th scope="col" className="whitespace-nowrap p-2">DP %</th>}
              {draft.tenors.map((term, i) => (
                <th key={i} scope="col" className="p-2">
                  <div className="flex items-center gap-1 font-normal">
                    <Input aria-label={`Tenor ${i + 1} in months`} className="w-16" type="number" min={1} max={120} required disabled={!editable} value={term} onChange={(e) => changeTenor(i, e.target.value)} />
                    <span aria-hidden>mo.</span>
                    {write && <Button aria-label={`Remove tenor ${i + 1}`} variant="ghost" size="icon" type="button" disabled={!editable || draft.tenors.length === 1} onClick={() => removeTenor(i)}><X /></Button>}
                  </div>
                </th>
              ))}
              {write && <th scope="col" className="p-2"><span className="sr-only">Remove row</span></th>}
            </tr>
          </thead>
          <tbody>
            {draft.rows.map((row, i) => (
              <tr key={i} className="border-t border-border">
                <td className="p-2"><AmountInput aria-label={`Row ${i + 1} original DP`} value={row.downPayment} required disabled={!editable} onChange={(downPayment) => updateRow(i, { downPayment })} /></td>
                {showPromo && (
                  <>
                    <td className="p-2"><AmountInput aria-label={`Row ${i + 1} DP promo`} value={row.promoDownPayment} disabled={!editable} onChange={(promoDownPayment) => updateRow(i, { promoDownPayment })} /></td>
                    <td className="p-2"><AmountInput aria-label={`Row ${i + 1} DP due`} value={row.payableDownPayment} disabled={!editable} onChange={(payableDownPayment) => updateRow(i, { payableDownPayment })} /></td>
                  </>
                )}
                {showPercent && <td className="p-2"><AmountInput aria-label={`Row ${i + 1} DP percentage`} value={row.downPaymentPercent} max={100} step="any" disabled={!editable} onChange={(downPaymentPercent) => updateRow(i, { downPaymentPercent })} /></td>}
                {row.installments.map((amount, j) => (
                  <td key={j} className="p-2">
                    <AmountInput aria-label={`Row ${i + 1} installment, tenor ${j + 1}`} value={amount} required min={1} disabled={!editable}
                      onChange={(value) => updateRow(i, { installments: row.installments.map((n, k) => k === j ? value : n) })} />
                  </td>
                ))}
                {write && (
                  <td className="p-2">
                    <Button aria-label={`Remove DP row ${i + 1}`} variant="ghost" size="icon" type="button" disabled={!editable || draft.rows.length === 1} onClick={() => set({ rows: draft.rows.filter((_, j) => i !== j) })}><Trash2 /></Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {write && (
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" disabled={!editable || draft.rows.length >= 30} onClick={() => set({ rows: [...draft.rows, blankRow(draft.tenors.length)] })}><Plus /> Add DP row</Button>
          <Button type="button" variant="outline" disabled={!editable || draft.tenors.length >= 12} onClick={addTenor}><Plus /> Add tenor</Button>
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {notes.map(({ key, label, maxLength }) => (
          <label key={key} className="grid gap-1.5 text-sm font-medium">
            {label}
            <Textarea rows={maxLength > 320 ? 4 : 2} value={draft[key]} maxLength={maxLength} onChange={(e) => set({ [key]: e.target.value })} disabled={!editable} />
          </label>
        ))}
      </div>
      {write && (
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={!editable || !dirty}>{save.isPending ? <Loader2 className="animate-spin" /> : <Save />} Save financing</Button>
          {dirty && <Button type="button" variant="ghost" disabled={!editable} onClick={() => setDraft(initial)}>Discard changes</Button>}
        </div>
      )}
    </form>
  );
}

function AmountInput({ value, onChange, min = 0, max = 1_000_000_000, step = 1, ...props }: {
  value: string;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  step?: number | "any";
  required?: boolean;
  disabled?: boolean;
  "aria-label"?: string;
}) {
  return (
    <Input
      {...props}
      type="number"
      inputMode={step === "any" ? "decimal" : "numeric"}
      className="w-28 font-mono text-xs tabular-nums [appearance:textfield] md:text-xs [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      {...{ value, min, max, step }}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

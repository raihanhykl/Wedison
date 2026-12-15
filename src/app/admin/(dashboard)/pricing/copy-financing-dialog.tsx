"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Copy, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ApiError, api, errorMessage } from "@/lib/admin/api";
import { PRICING_MODEL_LABEL, PRICING_MODEL_VARIANTS, PRICING_VARIANT_LABEL, type AdminConsumerFinancing, type PriceRegion, type PricingData } from "@/lib/admin/types";
import { rupiah } from "@/lib/pricing/select";
import { FinancingSelect } from "./financing-select";

type ModelVariant = (typeof PRICING_MODEL_VARIANTS)[number];
type CopyMode = "region" | "scheme";
type CopyPolicy = "skip" | "replace";
type Candidate = ModelVariant & { source: AdminConsumerFinancing; key: string };
type CopyRequest = {
  regionId: string;
  policy: CopyPolicy;
  copyNotes: boolean;
  copyTerms: boolean;
  targets: (ModelVariant & { sourceId: string; sourceUpdatedAt: string; targetUpdatedAt: string | null })[];
};
type CopyResult = { created: number; replaced: number; skipped: number };

const partnerModelKey = ({ partnerId, model, variant }: ModelVariant & { partnerId: string }) => `${partnerId}:${model}:${variant}`;
const modelLabel = ({ model, variant }: ModelVariant) =>
  variant === "SINGLE" ? PRICING_MODEL_LABEL[model] : `${PRICING_MODEL_LABEL[model]} · ${PRICING_VARIANT_LABEL[variant]}`;

export function CopyFinancingDialog({ data, initialRegion, initialSchemeId, onClose }: {
  data: PricingData;
  initialRegion: string;
  initialSchemeId?: string;
  onClose: () => void;
}) {
  const client = useQueryClient();
  const plans = data.consumerFinancing;
  const sourceRegions = data.regions.filter((region) => plans.some((plan) => plan.regionId === region.id));
  const [mode, setMode] = useState<CopyMode>(sourceRegions.length === 1 && data.regions.length === 1 ? "scheme" : "region");
  const [sourceId, setSourceId] = useState(initialRegion);
  const [targetId, setTargetId] = useState("");
  const [schemeId, setSchemeId] = useState(initialSchemeId ?? "");
  const sourceRegion = sourceRegions.find((item) => item.id === sourceId) ?? sourceRegions[0];
  const targetRegions = data.regions.filter((item) => mode === "scheme" || item.id !== sourceRegion?.id);
  const targetRegion = targetRegions.find((item) => item.id === targetId) ?? targetRegions[0];
  const partners = new Map(data.financingPartners.map((partner) => [partner.id, partner]));
  const schemeLabel = (plan: AdminConsumerFinancing) => `${partners.get(plan.partnerId)?.name ?? plan.partnerId} · ${modelLabel(plan)}`;
  const sourcePlans = plans.filter((plan) => plan.regionId === sourceRegion?.id).sort((a, b) => schemeLabel(a).localeCompare(schemeLabel(b)));
  const scheme = sourcePlans.find((plan) => plan.id === schemeId) ?? sourcePlans[0];

  const copy = useMutation({
    mutationFn: (body: CopyRequest) => api<{ data: CopyResult }>("/admin/pricing/consumer-financing/copy", { method: "POST", body }),
    onSuccess: async ({ data: result }) => {
      await client.invalidateQueries({ queryKey: ["pricing"] });
      toast.success(`Copy complete · ${result.created} created, ${result.replaced} replaced, ${result.skipped} skipped`);
      onClose();
    },
    onError: async (error) => {
      toast.error(errorMessage(error));
      if (error instanceof ApiError && error.status === 409) {
        await client.invalidateQueries({ queryKey: ["pricing"] });
      }
    },
  });

  const candidates: Candidate[] = mode === "region"
    ? sourcePlans.map((source) => ({ source, model: source.model, variant: source.variant, key: partnerModelKey(source) }))
    : scheme ? PRICING_MODEL_VARIANTS
      .filter((item) => targetRegion?.id !== scheme.regionId || item.model !== scheme.model || item.variant !== scheme.variant)
      .map((item) => ({ ...item, source: scheme, key: partnerModelKey({ ...item, partnerId: scheme.partnerId }) })) : [];

  const modeChange = (value: string) => {
    setMode(value as CopyMode);
    setTargetId(value === "scheme" ? (sourceRegion?.id ?? "") : "");
  };

  return (
    <Dialog open onOpenChange={(open) => { if (!open && !copy.isPending) onClose(); }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto p-4 sm:max-w-3xl sm:p-6">
        <DialogHeader>
          <DialogTitle>Copy financing schemes</DialogTitle>
          <DialogDescription>Reuse financing OTR prices, DP options, tenors, and monthly installments from saved schemes.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          <FinancingSelect label="Copy mode" value={mode} onChange={modeChange} disabled={copy.isPending}>
            <option value="region">Multiple schemes between regions</option>
            <option value="scheme">One scheme to selected models or variants</option>
          </FinancingSelect>
          <FinancingSelect label="Source region" value={sourceRegion?.id ?? ""} onChange={setSourceId} disabled={copy.isPending}>
            {sourceRegions.map((region) => <option key={region.id} value={region.id}>{region.nameId}</option>)}
          </FinancingSelect>
          {mode === "scheme" && (
            <FinancingSelect label="Source scheme" value={scheme?.id ?? ""} onChange={setSchemeId} disabled={copy.isPending}>
              {sourcePlans.map((plan) => <option key={plan.id} value={plan.id}>{schemeLabel(plan)}</option>)}
            </FinancingSelect>
          )}
          <FinancingSelect label="Destination region" value={targetRegion?.id ?? ""} onChange={setTargetId} disabled={copy.isPending}>
            {!targetRegion && <option value="">Add another pricing region</option>}
            {targetRegions.map((region) => <option key={region.id} value={region.id}>{region.nameId}{!region.isActive ? " (hidden)" : ""}</option>)}
          </FinancingSelect>
        </div>
        {sourceRegion && targetRegion && candidates.length > 0 ? (
          <CopyPreview
            key={`${mode}:${sourceRegion.id}:${targetRegion.id}:${mode === "scheme" ? scheme?.id : ""}`}
            {...{ mode, candidates, partners, targetRegion, onClose }}
            existing={plans.filter((plan) => plan.regionId === targetRegion.id)}
            saving={copy.isPending}
            onSave={(request) => copy.mutate(request)}
          />
        ) : <p className="text-sm text-muted-foreground">Choose a source and a destination with available schemes to copy.</p>}
      </DialogContent>
    </Dialog>
  );
}

function CopyPreview({ mode, candidates, partners, targetRegion, existing, saving, onSave, onClose }: {
  mode: CopyMode;
  candidates: Candidate[];
  partners: ReadonlyMap<string, PricingData["financingPartners"][number]>;
  targetRegion: PriceRegion;
  existing: AdminConsumerFinancing[];
  saving: boolean;
  onSave: (request: CopyRequest) => void;
  onClose: () => void;
}) {
  const [selection, setSelection] = useState(() => new Set(mode === "region" ? candidates.map(({ key }) => key) : []));
  const [policy, setPolicy] = useState<CopyPolicy>("skip");
  const [copyNotes, setCopyNotes] = useState(false);
  const [copyTerms, setCopyTerms] = useState(false);
  const byKey = new Map(existing.map((plan) => [partnerModelKey(plan), plan]));
  const selected = candidates.filter(({ key }) => selection.has(key));
  const matching = selected.filter(({ key }) => byKey.has(key)).length;
  const newCount = selected.length - matching;
  const canCopy = newCount > 0 || (policy === "replace" && matching > 0);

  function toggle(key: string, checked: boolean) {
    setSelection((current) => {
      const next = new Set(current);
      if (checked) next.add(key);
      else next.delete(key);
      return next;
    });
  }

  function submit() {
    onSave({
      regionId: targetRegion.id, policy, copyNotes, copyTerms,
      targets: selected.map(({ source, model, variant, key }) => ({
        sourceId: source.id, sourceUpdatedAt: source.updatedAt, model, variant,
        targetUpdatedAt: byKey.get(key)?.updatedAt ?? null,
      })),
    });
  }

  return (
    <div className="space-y-4">
      <FinancingSelect label="If a destination already has a scheme" value={policy} onChange={(value) => setPolicy(value as CopyPolicy)} disabled={saving}>
        <option value="skip">Skip existing schemes</option>
        <option value="replace">Replace existing pricing</option>
      </FinancingSelect>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <label className="inline-flex items-center gap-2 text-sm">
          <Checkbox checked={copyNotes} disabled={saving} onCheckedChange={(checked) => setCopyNotes(checked === true)} />
          Copy public notes
        </label>
        <label className="inline-flex items-center gap-2 text-sm">
          <Checkbox checked={copyTerms} disabled={saving} onCheckedChange={(checked) => setCopyTerms(checked === true)} />
          Copy financing terms
        </label>
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold">Destination preview · {targetRegion.nameId}</legend>
        <label className="flex min-h-9 items-center gap-2 text-sm font-medium">
          <Checkbox
            checked={selected.length === candidates.length ? true : selected.length > 0 ? "indeterminate" : false}
            disabled={saving}
            onCheckedChange={(checked) => setSelection(new Set(checked ? candidates.map((item) => item.key) : []))}
          />
          Select all destinations
        </label>
        <ul className="divide-y divide-border rounded-lg border border-border sm:max-h-64 sm:overflow-y-auto">
          {candidates.map(({ key, source, model, variant }) => {
            const partner = partners.get(source.partnerId);
            const current = byKey.get(key);
            const action = current ? policy === "replace" ? "Replace" : "Skip" : "Create";
            const shown = (current?.isActive ?? source.isActive) && targetRegion.isActive && partner?.isActive;
            return (
              <li key={key}>
                <label className="flex cursor-pointer items-start gap-3 px-3 py-2.5">
                  <Checkbox className="mt-0.5" checked={selection.has(key)} disabled={saving} onCheckedChange={(checked) => toggle(key, checked === true)} />
                  <div className="min-w-0 flex-1">
                    <p className="break-words text-sm font-medium">{partner?.name} · {modelLabel({ model, variant })}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {rupiah(source.otrPrice)} OTR · {source.rows.length} DP options · {source.tenors.join(", ")} mo.
                      {!shown && " · Hidden"}
                    </p>
                  </div>
                  <Badge variant={action === "Skip" ? "outline" : "secondary"}>{action}</Badge>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
      <div className="sticky -bottom-4 space-y-2 border-t border-border bg-background py-3 sm:static sm:border-t-0 sm:py-0">
        <div className="space-y-1 text-sm text-muted-foreground" aria-live="polite">
          <p>{newCount} to create · {policy === "replace" ? matching : 0} to replace · {policy === "skip" ? matching : 0} to skip</p>
          {selected.length > 200 && <p>Select up to 200 destinations per copy.</p>}
        </div>
        <DialogFooter className="flex-row justify-end">
          <Button type="button" variant="outline" disabled={saving} onClick={onClose}>Cancel</Button>
          <Button type="button" onClick={submit} disabled={saving || !canCopy || selected.length > 200}>
            {saving ? <Loader2 className="animate-spin" /> : <Copy />} Copy schemes
          </Button>
        </DialogFooter>
      </div>
    </div>
  );
}

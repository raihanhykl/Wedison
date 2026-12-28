"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { AuditLine } from "@/components/admin/audit";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { useCan } from "@/components/admin/providers";
import { api, errorMessage } from "@/lib/admin/api";
import type { AuditFields, PricingData } from "@/lib/admin/types";
import { cn } from "@/lib/utils";

type Result = { visible: boolean; published: boolean; meta: AuditFields | null };

/** Master switch: show or hide every price on the public website (prices stay saved here). */
export function VisibilityCard({ visible, meta }: { visible: boolean; meta: AuditFields | null }) {
  const qc = useQueryClient();
  const can = useCan("pricing");
  const [confirming, setConfirming] = useState(false);
  const save = useMutation({
    mutationFn: (next: boolean) => api<{ data: Result }>("/admin/pricing/visibility", { method: "PUT", body: { visible: next } }).then((r) => r.data),
    onSuccess: (r) => {
      qc.setQueryData<PricingData>(["pricing"], (d) => (d ? { ...d, visible: r.visible, visibilityMeta: r.meta } : d));
      const done = r.visible ? "Prices are now shown on the website" : "Prices are now hidden from the website";
      if (r.published) toast.success(done);
      else toast.warning("Saved, but the website could not be refreshed right away", { description: "The change will appear within about 5 minutes. Check the public page before relying on it." });
      setConfirming(false);
    },
    onError: (e) => {
      toast.error(errorMessage(e));
      setConfirming(false);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ["pricing"] }),
  });
  const Icon = visible ? Eye : EyeOff;

  return (
    <section
      aria-labelledby="price-visibility"
      className={cn("mb-6 flex items-start justify-between gap-4 rounded-xl border p-4 sm:items-center sm:p-5", visible ? "border-border bg-card" : "border-chart-4/50 bg-chart-4/10")}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", visible ? "bg-primary/10 text-primary" : "bg-chart-4/20 text-foreground")}>
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <h2 id="price-visibility" className="font-display text-base font-semibold">Show prices on the website</h2>
          <p role="status" className="mt-0.5 text-sm text-muted-foreground">
            {visible
              ? "Visitors can see prices, installments, BaaS fees and SuperCharge tariffs."
              : "All prices are hidden from visitors. You can still edit them here; nothing is deleted."}
          </p>
          {meta && <AuditLine item={meta} className="mt-1" />}
        </div>
      </div>
      <Switch
        checked={visible}
        disabled={!can.write || save.isPending}
        onCheckedChange={() => setConfirming(true)}
        aria-labelledby="price-visibility"
        className="mt-1 sm:mt-0"
      />
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={visible ? "Hide all prices on the website?" : "Show prices on the website?"}
        description={
          visible
            ? "Prices disappear from the home page, product pages, BaaS, SuperCharge and search engine data right away. Saved prices are kept."
            : "Every active price becomes public again right away. Make sure the prices below are up to date."
        }
        confirmLabel={visible ? "Hide prices" : "Show prices"}
        destructive={visible}
        loading={save.isPending}
        onConfirm={() => save.mutate(!visible)}
      />
    </section>
  );
}

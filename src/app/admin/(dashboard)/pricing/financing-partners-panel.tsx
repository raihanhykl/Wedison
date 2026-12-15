"use client";

import { useId, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil, Plus } from "lucide-react";
import { toast } from "sonner";
import { useCan } from "@/components/admin/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { api, errorMessage } from "@/lib/admin/api";
import type { AdminFinancingPartner, PricingData } from "@/lib/admin/types";

export function FinancingPartnersPanel({ data }: { data: PricingData }) {
  const { write } = useCan("pricing");
  const [selected, setSelected] = useState<AdminFinancingPartner | "new" | null>(null);
  const partners = data.financingPartners ?? [];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold">Financing partners</h2>
        {write && <Button onClick={() => setSelected("new")}><Plus /> Add financing partner</Button>}
      </div>
      {partners.length > 0 ? (
        <ul className="divide-y divide-border rounded-lg border border-border">
          {partners.map((partner) => {
            const count = data.consumerFinancing.filter((plan) => plan.partnerId === partner.id).length;
            return (
              <li key={partner.id} className="flex flex-wrap items-center justify-between gap-3 p-3 sm:px-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="break-words font-medium">{partner.name}</span>
                    <Badge variant={partner.isActive ? "secondary" : "outline"}>{partner.isActive ? "Active" : "Hidden"}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{count} {count === 1 ? "scheme" : "schemes"}</p>
                </div>
                {write && <Button variant="outline" aria-label={`Edit ${partner.name}`} onClick={() => setSelected(partner)}><Pencil /> Edit</Button>}
              </li>
            );
          })}
        </ul>
      ) : <p className="text-sm text-muted-foreground">No financing partners yet.</p>}
      {selected && <PartnerDialog partner={selected === "new" ? undefined : selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function PartnerDialog({ partner, onClose }: { partner?: AdminFinancingPartner; onClose: () => void }) {
  const nameId = useId();
  const queryClient = useQueryClient();
  const [name, setName] = useState(partner?.name ?? "");
  const [isActive, setActive] = useState(partner?.isActive ?? true);

  const save = useMutation({
    mutationFn: () => api(partner ? `/admin/pricing/consumer-financing/partners/${encodeURIComponent(partner.id)}` : "/admin/pricing/consumer-financing/partners", {
      method: partner ? "PATCH" : "POST",
      body: { name, isActive },
    }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["pricing"] });
      toast.success(partner ? "Financing partner updated" : "Financing partner added");
      onClose();
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  return (
    <Dialog open onOpenChange={(open) => { if (!open && !save.isPending) onClose(); }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{partner ? "Edit financing partner" : "Add financing partner"}</DialogTitle>
          <DialogDescription>The display name appears on product pages alongside the partner’s published schemes.</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); if (!save.isPending) save.mutate(); }}>
          <div className="space-y-1.5">
            <label htmlFor={nameId} className="text-sm font-medium">Display name</label>
            <Input id={nameId} value={name} onChange={(event) => setName(event.target.value)} required minLength={2} maxLength={80} disabled={save.isPending} />
          </div>
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-sm font-medium">
              <Switch checked={isActive} onCheckedChange={setActive} disabled={save.isPending} />
              Show on product pages
            </label>
            <p className="text-sm text-muted-foreground">Hiding a partner removes its schemes from the public site and keeps them available in the dashboard.</p>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" disabled={save.isPending} onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={save.isPending || name.trim().length < 2}>
              {save.isPending && <Loader2 className="animate-spin" />}
              {partner ? "Save partner" : "Add partner"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

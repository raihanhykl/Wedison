const legacyPartnerNames: Partial<Record<string, string>> = {
  WOM: "WOM Finance",
  AEON: "AEON",
};

export const financingPartnerName = ({ partner, partnerName }: { partner: string; partnerName?: string }) =>
  partnerName ?? legacyPartnerNames[partner] ?? partner;

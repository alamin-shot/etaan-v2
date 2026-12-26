"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { payoutSum } from "@/lib/admin/billing/payout-sum";
import type { PayoutParcel } from "@/types/api/admin/billing";
import type { PayoutFormValues } from "@/types/forms/admin-billing";

// The totals of the parcels that are ticked right now.
export function usePayoutSum(parcels: readonly PayoutParcel[]) {
  const { control } = useFormContext<PayoutFormValues>();
  const ticks = useWatch({ control, name: "parcels" });
  return payoutSum(parcels.filter((_, index) => ticks[index]?.picked));
}

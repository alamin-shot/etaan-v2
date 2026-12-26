"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { purchaseSum } from "@/lib/admin/purchasing/purchase-form";
import type { PurchaseFormValues } from "@/types/forms/admin-purchasing";

// Pieces and money of the purchase as typed so far; the backend adds it up itself.
export function usePurchaseSum() {
  const { control } = useFormContext<PurchaseFormValues>();
  const [lines, extraCost] = useWatch({
    control,
    name: ["lines", "extraCost"],
  });
  return purchaseSum(lines, extraCost);
}

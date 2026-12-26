import type { PayoutParcel } from "@/types/api/admin/billing";

// Cash minus the courier's fees, in poisha.
export function payoutSum(
  parcels: readonly Pick<PayoutParcel, "cash" | "fee">[],
) {
  const cash = parcels.reduce((sum, one) => sum + one.cash.amount, 0);
  const fees = parcels.reduce((sum, one) => sum + one.fee.amount, 0);
  return { count: parcels.length, cash, fees, expected: cash - fees };
}

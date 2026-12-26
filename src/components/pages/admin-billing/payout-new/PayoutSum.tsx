"use client";

import { Facts } from "@/components/shared/admin/Facts";
import { usePayoutSum } from "@/hooks/admin/billing/use-payout-sum";
import { formatMoney } from "@/lib/money/format-money";
import type { PayoutSumProps } from "@/types/components/pages/admin-billing";

// What the ticked parcels come to. Only a help: the backend works the payout out itself.
export function PayoutSum({ parcels, t }: PayoutSumProps) {
  const sum = usePayoutSum(parcels);
  return (
    <div aria-live="polite">
      <Facts
        items={[
          { label: t.parcels, value: sum.count },
          { label: t.cash, value: formatMoney(sum.cash) },
          { label: t.fees, value: formatMoney(sum.fees) },
          { label: t.expected, value: formatMoney(sum.expected) },
        ]}
      />
    </div>
  );
}

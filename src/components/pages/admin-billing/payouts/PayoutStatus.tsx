import { Badge } from "@/components/ui/badge";
import { PAYOUT_STATUS_BADGE } from "@/constants/admin/billing";
import type { PayoutStatusProps } from "@/types/components/pages/admin-billing";

// Matches, too little, too much, or explained.
export function PayoutStatus({ status, t }: PayoutStatusProps) {
  return (
    <Badge variant={PAYOUT_STATUS_BADGE[status]}>
      {t.payouts.state[status]}
    </Badge>
  );
}

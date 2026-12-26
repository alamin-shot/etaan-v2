import { Badge } from "@/components/ui/badge";
import { PURCHASE_STATUS_BADGE } from "@/constants/admin/purchasing";
import type { PurchaseStatusProps } from "@/types/components/pages/admin-purchases";

// Not received, received, cancelled.
export function PurchaseStatus({ status, t }: PurchaseStatusProps) {
  return (
    <Badge variant={PURCHASE_STATUS_BADGE[status]}>
      {t.purchases.state[status]}
    </Badge>
  );
}

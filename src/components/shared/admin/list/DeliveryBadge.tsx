import { Badge } from "@/components/ui/badge";
import { DELIVERY_STATUS_BADGE } from "@/constants/admin/orders";
import type { DeliveryBadgeProps } from "@/types/components/shared/admin-badges";

// Where an order is, in words and colour.
export function DeliveryBadge({ status, t }: DeliveryBadgeProps) {
  return (
    <Badge variant={DELIVERY_STATUS_BADGE[status]}>
      {t.orders.delivery[status]}
    </Badge>
  );
}

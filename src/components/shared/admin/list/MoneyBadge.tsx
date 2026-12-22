import { Badge } from "@/components/ui/badge";
import { MONEY_STATUS_BADGE } from "@/constants/admin/orders";
import type { MoneyBadgeProps } from "@/types/components/shared/admin-badges";

// Where an order's cash is, in words and colour.
export function MoneyBadge({ status, t }: MoneyBadgeProps) {
  return (
    <Badge variant={MONEY_STATUS_BADGE[status]}>{t.orders.money[status]}</Badge>
  );
}

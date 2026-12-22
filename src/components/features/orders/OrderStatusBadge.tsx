import { Badge } from "@/components/ui/badge";
import type { OrderStatusBadgeProps } from "@/types/components/features/orders";

const PROBLEM = ["delivery_failed", "returned", "cancelled"];

// The delivery status as a small label, e.g. in "My orders".
export function OrderStatusBadge({ status, t }: OrderStatusBadgeProps) {
  const variant =
    status === "delivered"
      ? "success"
      : PROBLEM.includes(status)
        ? "warning"
        : "neutral";
  return (
    <Badge variant={variant} size="sm">
      {t.status[status]}
    </Badge>
  );
}

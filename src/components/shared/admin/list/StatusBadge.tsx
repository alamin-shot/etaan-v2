import { Badge } from "@/components/ui/badge";
import { PRODUCT_STATUS_BADGE } from "@/constants/admin/list";
import type { StatusBadgeProps } from "@/types/components/shared/admin-list";

// Product status as a Badge variant (plan 07 §4): draft, active, archived.
export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <Badge size="sm" variant={PRODUCT_STATUS_BADGE[status]}>
      {label}
    </Badge>
  );
}

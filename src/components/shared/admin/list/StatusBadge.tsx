import { Badge } from "@/components/ui/badge";
import { PRODUCT_STATUS_BADGE } from "@/constants/admin/list";
import type { StatusBadgeProps } from "@/types/components/shared/admin-badges";

// Product status as a Badge variant (plan 07 §4): draft, active, archived.
export function StatusBadge({ status, label }: StatusBadgeProps) {
  return <Badge variant={PRODUCT_STATUS_BADGE[status]}>{label}</Badge>;
}

import { Badge } from "@/components/ui/badge";
import { DISCOUNT_BADGE } from "@/constants/admin/discounts";
import type { DiscountStatusProps } from "@/types/components/pages/admin-discount";

// Not started, active, ended or off, in words and colour.
export function DiscountStatus({ status, label }: DiscountStatusProps) {
  return <Badge variant={DISCOUNT_BADGE[status]}>{label}</Badge>;
}

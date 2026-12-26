import { Badge } from "@/components/ui/badge";
import { RETURN_STATUS_BADGE } from "@/constants/admin/returns";
import type { ReturnStatusProps } from "@/types/components/pages/admin-return";

// Where a case stands, in words and colour.
export function ReturnStatus({ status, t }: ReturnStatusProps) {
  return (
    <Badge variant={RETURN_STATUS_BADGE[status]}>{t.status[status]}</Badge>
  );
}

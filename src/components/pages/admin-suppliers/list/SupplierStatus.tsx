import { Badge } from "@/components/ui/badge";
import type { SupplierStatusProps } from "@/types/components/pages/admin-suppliers";

// In use, or kept only for old purchases.
export function SupplierStatus({ active, t }: SupplierStatusProps) {
  return (
    <Badge variant={active ? "pill-success" : "pill-neutral"}>
      {active ? t.suppliers.active : t.suppliers.inactive}
    </Badge>
  );
}

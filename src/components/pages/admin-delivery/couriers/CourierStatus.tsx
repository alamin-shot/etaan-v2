import { Badge } from "@/components/ui/badge";
import type { CourierStatusProps } from "@/types/components/pages/admin-delivery";

// In use, or kept only for old parcels.
export function CourierStatus({ active, t }: CourierStatusProps) {
  return (
    <Badge variant={active ? "pill-success" : "pill-neutral"}>
      {active ? t.couriers.active : t.couriers.inactive}
    </Badge>
  );
}

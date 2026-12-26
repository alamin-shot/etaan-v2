import { Badge } from "@/components/ui/badge";
import type { CollectionStatusProps } from "@/types/components/pages/admin-product-tools";

export function CollectionStatus({ active, t }: CollectionStatusProps) {
  return (
    <Badge variant={active ? "pill-success" : "pill-neutral"}>
      {active ? t.active : t.hidden}
    </Badge>
  );
}

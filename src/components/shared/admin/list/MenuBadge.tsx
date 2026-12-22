import { Badge } from "@/components/ui/badge";
import type { MenuBadgeProps } from "@/types/components/shared/admin-badges";

// Whether a category shows in the shop menu.
export function MenuBadge({ hidden, t }: MenuBadgeProps) {
  return (
    <Badge variant={hidden ? "pill-neutral" : "pill-success"}>
      {hidden ? t.hidden : t.shown}
    </Badge>
  );
}

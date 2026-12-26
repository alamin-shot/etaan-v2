import { Badge } from "@/components/ui/badge";
import type { OrderTagsProps } from "@/types/components/pages/admin-order-panels";

// Labels staff gave an order: gift, urgent, VIP, exchange.
export function OrderTags({ tags }: OrderTagsProps) {
  if (!tags.length) return null;
  return (
    <span className="flex flex-wrap gap-1">
      {tags.map((tag) => (
        <Badge key={tag} variant="pill-neutral" size="sm">
          {tag}
        </Badge>
      ))}
    </span>
  );
}

import { Badge } from "@/components/ui/badge";
import type { ProductCardBadgesProps } from "@/types/components/shared/product-card";

const VARIANTS = {
  new: "new",
  sale: "sale",
  flash_sale: "sale",
  best_seller: "neutral",
} as const;

// Top-left labels over the image; "Sold out" wins over every other badge.
export function ProductCardBadges({ product, labels }: ProductCardBadgesProps) {
  if (product.availability === "out") {
    return (
      <Badge variant="out-of-stock" size="sm" className="absolute top-2 left-2">
        {labels.badges.sold_out}
      </Badge>
    );
  }
  if (product.badges.length === 0) return null;
  return (
    <ul className="absolute top-2 left-2 flex flex-col items-start gap-1">
      {product.badges.map((badge) => (
        <li key={badge}>
          <Badge variant={VARIANTS[badge]} size="sm">
            {labels.badges[badge]}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

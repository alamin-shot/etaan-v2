import { stockLines, thresholdOf } from "@/mocks/helpers/stock";
import type { MockProduct } from "@/types/mocks/catalog";

// The admin's stock word (D-277): out when every size is sold out, low when at least one size is
// at or below the product's limit but not sold out (the overview's rule). The shop's cards keep
// their own rule (productStock).
export function adminStock(product: MockProduct) {
  const left = stockLines(product)
    .map((line) => line.qty)
    .filter((qty) => qty > 0);
  if (left.length === 0) return "out" as const;
  const limit = thresholdOf(product);
  return left.some((qty) => qty <= limit)
    ? ("low" as const)
    : ("in_stock" as const);
}

// Only a draft that was never published may be deleted (D-257).
export const isDeletable = (product: MockProduct) =>
  product.status === "draft" && product.neverPublished === true;

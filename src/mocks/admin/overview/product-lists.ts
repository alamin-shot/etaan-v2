import { hash } from "@/mocks/helpers/hash";
import { stockQty, thresholdOf } from "@/mocks/helpers/stock";
import type { Overview } from "@/types/api/admin/overview";
import type { MockProduct } from "@/types/mocks/catalog";

const LIST_SIZE = 5;

// Top sellers of a period: a stable pick per period start, most sold first.
export function topProducts(
  products: MockProduct[],
  seed: string,
  days: number,
) {
  return [...products]
    .sort((a, b) => hash(`${seed}|${a.id}`) - hash(`${seed}|${b.id}`))
    .slice(0, LIST_SIZE)
    .map((product) => ({
      id: product.id,
      name: product.name,
      sold: days * (2 + (hash(`sold|${seed}|${product.id}`) % 6)),
    }))
    .sort((a, b) => b.sold - a.sold);
}

// Sizes at or below the product's low-stock threshold, from the same stock numbers the shop shows.
export function lowStock(products: MockProduct[]) {
  const items: Overview["lowStock"] = [];
  for (const product of products) {
    for (const size of product.sizes) {
      const colour = product.colours[0];
      const left = colour ? stockQty(product, colour, size) : 0;
      if (left > 0 && left <= thresholdOf(product)) {
        items.push({
          id: `${product.id}:${size}`,
          name: `${product.name} · ${size}`,
          left,
          threshold: thresholdOf(product),
        });
        break;
      }
    }
    if (items.length === LIST_SIZE) break;
  }
  return items.sort((a, b) => a.left - b.left);
}

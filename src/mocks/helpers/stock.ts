import { STOCK_LIMITS } from "@/constants/admin/products";
import { hash } from "@/mocks/helpers/hash";
import { stockKey } from "@/mocks/helpers/sku-id";
import type { MockProduct } from "@/types/mocks/catalog";

// Stock per SKU: the admin's number when set (L2), else a stable seed: about 1 in 10 sizes sold
// out, 1 in 10 low (1–3 left).
export function stockQty(product: MockProduct, colour: string, size: string) {
  const saved = product.stock?.[stockKey(colour, size)];
  if (saved !== undefined) return saved;
  if (product.soldOut) return 0;
  const roll = hash(`${product.id}|${colour}|${size}`) % 20;
  if (roll < 2) return 0;
  if (roll < 4) return (roll % 3) + 1;
  return 12 + roll;
}

export const thresholdOf = (product: MockProduct) =>
  product.lowStockThreshold ?? STOCK_LIMITS.thresholdDefault;

// "low" at or below the product's threshold (L2, D-267).
export function stockStatus(qty: number, threshold: number) {
  if (qty === 0) return "out" as const;
  return qty <= threshold ? ("low" as const) : ("in_stock" as const);
}

// Every SKU's stock, colours then sizes in shop order.
export const stockLines = (product: MockProduct) =>
  product.colours.flatMap((colour) =>
    product.sizes.map((size) => ({
      colour,
      size,
      qty: stockQty(product, colour, size),
    })),
  );

// Card availability: out when every SKU is out, low when nothing is above the threshold.
export function productStock(product: MockProduct) {
  const best = Math.max(0, ...stockLines(product).map((line) => line.qty));
  return stockStatus(best, thresholdOf(product));
}

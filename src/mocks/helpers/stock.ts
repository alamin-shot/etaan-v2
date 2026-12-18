import { hash } from "@/mocks/helpers/hash";
import { stockKey } from "@/mocks/helpers/sku-id";
import type { MockProduct } from "@/types/mocks/catalog";

const LOW_STOCK_MAX = 3;

// Stock per SKU: the admin's number when set (A2), else a stable seed: about 1 in 10 sizes sold
// out, 1 in 10 low (1–3 left).
export function stockQty(product: MockProduct, colour: string, size: string) {
  const saved = product.stock?.[stockKey(colour, size)];
  if (saved !== undefined) return saved;
  if (product.soldOut) return 0;
  const roll = hash(`${product.id}|${colour}|${size}`) % 20;
  if (roll < 2) return 0;
  if (roll < 4) return (roll % LOW_STOCK_MAX) + 1;
  return 12 + roll;
}

export function stockStatus(qty: number) {
  if (qty === 0) return "out" as const;
  return qty <= LOW_STOCK_MAX ? ("low" as const) : ("in_stock" as const);
}

// Card availability: out when every SKU is out, low when nothing is plentiful.
export function productStock(product: MockProduct) {
  const quantities = product.colours.flatMap((colour) =>
    product.sizes.map((size) => stockQty(product, colour, size)),
  );
  const best = Math.max(0, ...quantities);
  return stockStatus(best);
}

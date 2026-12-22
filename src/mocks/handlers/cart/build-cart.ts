import { cartLine, money } from "@/mocks/handlers/cart/cart-line";
import { findAnySku } from "@/mocks/handlers/cart/find-sku";
import type { Cart, CartWarning } from "@/types/api/cart";
import type { MockCartLine } from "@/types/mocks/cart";
import type { MockProduct } from "@/types/mocks/catalog";

// Saved lines → the Cart contract, priced now (L6). `products` is the whole catalogue, so an
// unpublished item is still shown. Nothing disappears silently: a quantity above what can be
// bought is lowered with a warning.
export function buildCart(
  id: string,
  saved: MockCartLine[],
  products: MockProduct[],
  now: Date,
): Cart {
  const warnings: CartWarning[] = [];
  const lines = saved.flatMap((item) => {
    const sku = findAnySku(products, item.skuId, now);
    if (!sku) return [];
    const line = cartLine(item, sku);
    if (line.status === "ok" && item.qty > line.qty) {
      warnings.push({
        code: "QTY_REDUCED",
        lineId: line.lineId,
        requested: item.qty,
        applied: line.qty,
      });
    }
    return [line];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal.amount, 0);
  return {
    id,
    lines,
    pricing: { subtotal: money(subtotal), total: money(subtotal) },
    warnings,
  };
}

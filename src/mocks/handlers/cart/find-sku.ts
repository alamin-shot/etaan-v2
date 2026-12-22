import { CART_LIMITS } from "@/constants/cart/cart";
import { priceAt } from "@/mocks/helpers/price-at";
import { skuId } from "@/mocks/helpers/sku-id";
import { stockQty, stockStatus, thresholdOf } from "@/mocks/helpers/stock";
import type { MockSku } from "@/types/mocks/cart";
import type { MockProduct } from "@/types/mocks/catalog";

// A SKU with its price now, stock and the most one line may hold (L5, D-280): 10, or 2 on a
// flash sale (D-119), never above stock. Looks in the products it is given.
export function findAnySku(
  products: MockProduct[],
  id: string,
  now: Date,
): MockSku | undefined {
  for (const product of products) {
    if (!id.startsWith(`${product.id}-`)) continue;
    for (const colour of product.colours) {
      for (const size of product.sizes) {
        if (skuId(product.id, colour, size) !== id) continue;
        const priced = priceAt(product, now);
        const stock = stockQty(product, colour, size);
        const limit = priced.flashSaleId
          ? CART_LIMITS.flashSalePerLine
          : CART_LIMITS.perLine;
        return {
          product,
          colour,
          size,
          price: priced.currentPrice,
          status: stockStatus(stock, thresholdOf(product)),
          stock,
          maxQty: Math.min(limit, stock),
        };
      }
    }
  }
  return undefined;
}

// Only published products can be bought.
export function findSku(products: MockProduct[], id: string, now: Date) {
  const sku = findAnySku(products, id, now);
  return sku?.product.status === "active" ? sku : undefined;
}

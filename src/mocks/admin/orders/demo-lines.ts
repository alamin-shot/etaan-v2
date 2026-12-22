import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import { describeSku, money } from "@/mocks/handlers/cart/cart-line";
import { hash } from "@/mocks/helpers/hash";
import { skuId } from "@/mocks/helpers/sku-id";
import { stockStatus } from "@/mocks/helpers/stock";
import type { OrderLine } from "@/types/api/orders";

const SOLD = MOCK_PRODUCTS.filter((product) => product.status === "active");

// One to three different items of the seed catalogue at their normal price; always the same for one
// seed text.
export function demoLines(seed: string): OrderLine[] {
  const lines = new Map<string, OrderLine>();
  const count = 1 + (hash(`${seed}|lines`) % 3);
  for (let index = 0; index < count; index += 1) {
    const roll = hash(`${seed}|line|${index}`);
    const product = SOLD[roll % SOLD.length];
    const colour = product?.colours[roll % product.colours.length];
    const size = product?.sizes[roll % product.sizes.length];
    if (!product || !colour || !size) continue;
    const id = skuId(product.id, colour, size);
    const qty = roll % 5 === 0 ? 2 : 1;
    const sku = { product, colour, size, price: product.price };
    lines.set(id, {
      skuId: id,
      ...describeSku({
        ...sku,
        stock: qty,
        status: stockStatus(qty, 0),
        maxQty: qty,
      }),
      qty,
      unitPrice: money(product.price),
      lineTotal: money(product.price * qty),
    });
  }
  return [...lines.values()];
}

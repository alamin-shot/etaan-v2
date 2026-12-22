import { CART_LIMITS } from "@/constants/cart/cart";
import { colourOf } from "@/mocks/helpers/option-label";
import { productImage } from "@/mocks/helpers/product-image";
import { imagesOf } from "@/mocks/helpers/product-photos";
import type { CartLine } from "@/types/api/cart";
import type { MockCartLine, MockSku } from "@/types/mocks/cart";

export const money = (amount: number) => ({ amount, currency: "BDT" as const });

// What a bag line and an order line both show of a SKU.
export function describeSku({ product, colour, size }: MockSku) {
  return {
    product: {
      id: product.id,
      slug: product.slug,
      name: product.name,
      image:
        imagesOf(product, colour)[0] ?? productImage(product, colour, "front"),
    },
    colour: { code: colour, name: colourOf(colour).name },
    size: { code: size, label: size },
  };
}

// A saved line priced now. An unpublished or sold-out item keeps its line and counts as 0 (L6).
export function cartLine(saved: MockCartLine, sku: MockSku): CartLine {
  const active = sku.product.status === "active";
  const status = !active ? "unavailable" : sku.maxQty === 0 ? "sold_out" : "ok";
  const buyable = status === "ok";
  const qty = Math.min(saved.qty, buyable ? sku.maxQty : CART_LIMITS.perLine);
  const changed =
    buyable && saved.price !== undefined && saved.price !== sku.price;
  return {
    lineId: saved.skuId,
    skuId: saved.skuId,
    ...describeSku(sku),
    qty,
    maxQty: active ? sku.maxQty : 0,
    unitPrice: money(sku.price),
    priceChanged: changed ? { from: money(saved.price ?? 0) } : null,
    lineTotal: money(buyable ? sku.price * qty : 0),
    status,
    stockStatus: active ? sku.status : "out",
  };
}

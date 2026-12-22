import type { AnalyticsItem } from "@/types/analytics/events";
import type { Cart, CartLine } from "@/types/api/cart";
import type { Money, ProductCard } from "@/types/api/catalog";
import type { OrderLine } from "@/types/api/orders";

// Money is stored in poisha; GA4 expects taka.
export const toTaka = (money: Money) => money.amount / 100;

export const lineItem = (
  line: Pick<
    CartLine | OrderLine,
    "product" | "colour" | "size" | "unitPrice" | "qty"
  >,
  quantity = line.qty,
): AnalyticsItem => ({
  item_id: line.product.id,
  item_name: line.product.name,
  item_variant: `${line.colour.name} / ${line.size.label}`,
  price: toTaka(line.unitPrice),
  quantity,
});

export const cardItem = (product: ProductCard): AnalyticsItem => ({
  item_id: product.id,
  item_name: product.name,
  price: toTaka(product.price),
});

// One line, or part of it, added or removed.
export const lineBasket = (line: CartLine, quantity = line.qty) => ({
  currency: line.unitPrice.currency,
  value: toTaka(line.unitPrice) * quantity,
  items: [lineItem(line, quantity)],
});

// The whole bag. Unknown after a refresh in the middle of the checkout: then only the step counts.
export const cartBasket = (cart: Cart | null) =>
  cart
    ? {
        currency: cart.pricing.subtotal.currency,
        value: toTaka(cart.pricing.subtotal),
        items: cart.lines.map((line) => lineItem(line)),
      }
    : { items: [] };

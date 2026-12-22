import type { Availability, ProductDetail } from "@/types/api/catalog";

// A product page, at the lowest price that can be bought right now (as in its JSON-LD).
export function productBasket(
  product: ProductDetail,
  availability: Availability,
) {
  const buyable = availability.filter((sku) => sku.stock.status !== "out");
  const prices = (buyable.length > 0 ? buyable : availability).map(
    (sku) => sku.price.amount / 100,
  );
  const item = { item_id: product.id, item_name: product.name };
  if (prices.length === 0) return { items: [item] };
  const price = Math.min(...prices);
  const currency = "BDT" as const;
  return { currency, value: price, items: [{ ...item, price }] };
}

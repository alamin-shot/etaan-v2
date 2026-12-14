import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import { priceAt } from "@/mocks/helpers/price-at";
import { fail, ok } from "@/mocks/helpers/respond";
import { stockQty, stockStatus } from "@/mocks/helpers/stock";
import type { MockHandler } from "@/types/mocks/handler";

const money = (amount: number) => ({ amount, currency: "BDT" as const });

// GET /catalog/products/{slug}/availability: price + stock per SKU (D-068). `qty` only when low.
export const getAvailability: MockHandler = (_request, { params, now }) => {
  const product = MOCK_PRODUCTS.find((item) => item.slug === params.slug);
  if (!product) return fail(404, "NOT_FOUND", "Product not found.");
  const priced = priceAt(product, now);
  return ok(
    product.colours.flatMap((colour) =>
      product.sizes.map((size) => {
        const qty = stockQty(product, colour, size);
        const status = stockStatus(qty);
        return {
          skuId: `${product.id}-${colour}-${size}`,
          price: money(priced.currentPrice),
          ...(priced.currentCompareAt && {
            compareAtPrice: money(priced.currentCompareAt),
          }),
          ...(priced.flashSaleId && { flashSaleId: priced.flashSaleId }),
          stock: status === "low" ? { status, qty } : { status },
        };
      }),
    ),
  );
};

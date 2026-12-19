import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { priceAt } from "@/mocks/helpers/price-at";
import { fail, ok } from "@/mocks/helpers/respond";
import { skuId } from "@/mocks/helpers/sku-id";
import { stockQty, stockStatus, thresholdOf } from "@/mocks/helpers/stock";
import type { MockHandler } from "@/types/mocks/handler";

const money = (amount: number) => ({ amount, currency: "BDT" as const });

// GET /catalog/products/{slug}/availability: price + stock per SKU (D-068). `qty` only when low.
export const getAvailability: MockHandler = async (
  _request,
  { params, now, store },
) => {
  const { products } = await loadCatalog(store);
  const product = products.find((item) => item.slug === params.slug);
  if (!product) return fail(404, "NOT_FOUND", "Product not found.");
  const priced = priceAt(product, now);
  return ok(
    product.colours.flatMap((colour) =>
      product.sizes.map((size) => {
        const qty = stockQty(product, colour, size);
        const status = stockStatus(qty, thresholdOf(product));
        return {
          skuId: skuId(product.id, colour, size),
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

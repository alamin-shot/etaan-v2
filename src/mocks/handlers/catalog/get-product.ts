import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { priceAt } from "@/mocks/helpers/price-at";
import { fail, ok } from "@/mocks/helpers/respond";
import { toProductDetail } from "@/mocks/helpers/to-product-detail";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/products/{slug}
export const getProduct: MockHandler = async (
  _request,
  { params, now, store },
) => {
  const catalog = await loadCatalog(store);
  const product = catalog.products.find((item) => item.slug === params.slug);
  if (!product) return fail(404, "NOT_FOUND", "Product not found.");
  return ok(toProductDetail(priceAt(product, now), catalog));
};

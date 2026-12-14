import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import { priceAt } from "@/mocks/helpers/price-at";
import { fail, ok } from "@/mocks/helpers/respond";
import { toProductDetail } from "@/mocks/helpers/to-product-detail";
import { validateInput } from "@/mocks/helpers/validate-input";
import { localeQuerySchema } from "@/validations/api/locale-schema";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/products/{slug}?locale=
export const getProduct: MockHandler = (request, { params, now }) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  const product = MOCK_PRODUCTS.find((item) => item.slug === params.slug);
  if (!product) return fail(404, "NOT_FOUND", "Product not found.");
  return ok(toProductDetail(priceAt(product, now), input.value.locale));
};

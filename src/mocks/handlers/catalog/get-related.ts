import { MOCK_PRODUCTS } from "@/mocks/data/catalog/products";
import { priceAt } from "@/mocks/helpers/price-at";
import { fail, ok } from "@/mocks/helpers/respond";
import { toProductCard } from "@/mocks/helpers/to-product-card";
import { validateInput } from "@/mocks/helpers/validate-input";
import { localeQuerySchema } from "@/validations/api/locale-schema";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockHandler } from "@/types/mocks/handler";

const MAX_RELATED = 12;

// GET /catalog/products/{slug}/related: same category first, then the same audience; max 12.
export const getRelated: MockHandler = (request, { params, now }) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  const product = MOCK_PRODUCTS.find((item) => item.slug === params.slug);
  if (!product) return fail(404, "NOT_FOUND", "Product not found.");
  const others = MOCK_PRODUCTS.filter(
    (item) => item.id !== product.id && item.audience === product.audience,
  );
  const sameCategory = (item: MockProduct) =>
    item.categories[0] === product.categories[0] ? 0 : 1;
  const related = [...others]
    .sort(
      (a, b) => sameCategory(a) - sameCategory(b) || a.salesRank - b.salesRank,
    )
    .slice(0, MAX_RELATED);
  return ok(
    related.map((item) =>
      toProductCard(priceAt(item, now), input.value.locale),
    ),
  );
};

import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { findCategory, toCategorySummary } from "@/mocks/helpers/find-category";
import { priceAt } from "@/mocks/helpers/price-at";
import { ok } from "@/mocks/helpers/respond";
import { searchProducts } from "@/mocks/helpers/search-products";
import { toProductCard } from "@/mocks/helpers/to-product-card";
import { validateInput } from "@/mocks/helpers/validate-input";
import { suggestQuerySchema } from "@/validations/api/search/search-schemas";
import type { MockHandler } from "@/types/mocks/handler";

const MAX_PRODUCTS = 6;
const MAX_CATEGORIES = 5;

// GET /search/suggest?q= (≥ 2 characters): up to 6 products and 5 categories.
export const suggest: MockHandler = async (request, { now, store }) => {
  const input = validateInput(suggestQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { q } = input.value;
  const needle = q.toLocaleLowerCase();
  const catalog = await loadCatalog(store);
  const products = searchProducts(
    catalog.products.map((product) => priceAt(product, now)),
    q,
  ).slice(0, MAX_PRODUCTS);
  const categories = catalog.categories
    .filter(
      (category) =>
        category.kind !== "group" &&
        category.name.toLocaleLowerCase().includes(needle),
    )
    .slice(0, MAX_CATEGORIES);
  return ok({
    products: products.map((product) => {
      const { id, slug, name, image, price, compareAtPrice } = toProductCard(
        product,
        catalog,
      );
      return { id, slug, name, image, price, compareAtPrice };
    }),
    categories: categories.map((category) => {
      const { name, href } = toCategorySummary(category);
      const audience = category.parentId?.split("/")[0];
      const parentName =
        audience && findCategory(catalog.categories, audience)?.name;
      return { name, href, ...(parentName && { parentName }) };
    }),
  });
};

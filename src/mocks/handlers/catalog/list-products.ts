import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { categoryProducts } from "@/mocks/helpers/category-products";
import { filterProducts } from "@/mocks/helpers/filter-products";
import { findCategory } from "@/mocks/helpers/find-category";
import { paginate } from "@/mocks/helpers/paginate";
import { priceAt } from "@/mocks/helpers/price-at";
import { fail, ok } from "@/mocks/helpers/respond";
import { sortProducts } from "@/mocks/helpers/sort-products";
import { toProductCard } from "@/mocks/helpers/to-product-card";
import { validateInput } from "@/mocks/helpers/validate-input";
import { productListQuerySchema } from "@/validations/api/catalog/product-query-schema";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/products: category (optional) → filters → sort → page (max 48).
export const listProducts: MockHandler = async (request, { now, store }) => {
  const input = validateInput(productListQuerySchema, request.query);
  if (!input.ok) return input.response;
  const query = input.value;
  const catalog = await loadCatalog(store);
  const category = query.category
    ? findCategory(catalog.categories, query.category)
    : undefined;
  if (query.category && !category)
    return fail(404, "NOT_FOUND", "Category not found.");
  const base = category
    ? categoryProducts(catalog, category, now)
    : catalog.products.map((product) => priceAt(product, now));
  const inSale = query.flashSale
    ? base.filter((product) => product.flashSaleId === query.flashSale)
    : base;
  const sorted = sortProducts(filterProducts(inSale, query), query.sort);
  const { items, pagination } = paginate(sorted, query.page, query.pageSize);
  return ok(
    items.map((product) => toProductCard(product, catalog)),
    { pagination },
  );
};

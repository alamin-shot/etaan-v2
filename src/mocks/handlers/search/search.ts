import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { buildFacets } from "@/mocks/helpers/build-facets";
import { filterProducts } from "@/mocks/helpers/filter-products";
import { paginate } from "@/mocks/helpers/paginate";
import { priceAt } from "@/mocks/helpers/price-at";
import { ok } from "@/mocks/helpers/respond";
import { searchProducts } from "@/mocks/helpers/search-products";
import { sortProducts } from "@/mocks/helpers/sort-products";
import { toProductCard } from "@/mocks/helpers/to-product-card";
import { validateInput } from "@/mocks/helpers/validate-input";
import { searchQuerySchema } from "@/validations/api/search/search-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// GET /search: text match → facets (of all matches) → filters → sort → page.
export const search: MockHandler = async (request, { now, store }) => {
  const input = validateInput(searchQuerySchema, request.query);
  if (!input.ok) return input.response;
  const query = input.value;
  const catalog = await loadCatalog(store);
  const matches = searchProducts(
    catalog.products.map((product) => priceAt(product, now)),
    query.q,
  );
  const sorted = sortProducts(filterProducts(matches, query), query.sort);
  const { items, pagination } = paginate(sorted, query.page, query.pageSize);
  return ok(
    items.map((product) => toProductCard(product, catalog)),
    { pagination, facets: buildFacets(matches) },
  );
};

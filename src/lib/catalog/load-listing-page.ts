import type { ProductListQuery } from "@/types/api/catalog";

// The next page of a category or of search results. The HTTP code is loaded on the first click.
export async function loadListingPage(query: ProductListQuery, q?: string) {
  if (q) {
    const { searchPage } = await import("@/services/search/search-page");
    return searchPage({ ...query, q });
  }
  const { listProducts } = await import("@/services/catalog/list-products");
  return listProducts(query);
}

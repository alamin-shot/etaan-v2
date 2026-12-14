// Sort orders for listing and search (API-CONTRACTS, D-137). "relevance" only changes order on search.
export const PRODUCT_SORTS = [
  "relevance",
  "newest",
  "best_selling",
  "price_asc",
  "price_desc",
  "name_asc",
] as const;

// Category pages offer every sort but "relevance" (it only means something for a search).
export const CATEGORY_SORTS = PRODUCT_SORTS.filter(
  (sort) => sort !== "relevance",
);

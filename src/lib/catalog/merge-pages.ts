import type { ProductCard } from "@/types/api/catalog";
import type { ProductListMeta } from "@/types/api/pagination";
import type { Result } from "@/types/api/result";

// Pages 1..n fetched together → one list (category and search). Null when page 1 failed; a later
// page that failed or is past the end is left out, and Load more continues after the last good one.
export function mergePages(results: Result<ProductCard[], ProductListMeta>[]) {
  const first = results[0];
  if (!first?.ok) return null;
  const loaded = results.flatMap((result) =>
    result.ok && result.data.length > 0 ? [result] : [],
  );
  const { total, totalPages } = first.meta.pagination;
  return {
    products: loaded.flatMap((result) => result.data),
    pagination: { total, totalPages, lastPage: loaded.length },
    facets: first.meta.facets,
  };
}

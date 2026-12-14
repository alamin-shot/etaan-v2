import { clientRequest } from "@/lib/http/client-request";
import { productCardListSchema } from "@/validations/api/catalog/product-card-schema";
import type { SearchQuery } from "@/types/api/search";

// Browser: one more page of search results (Load more), through /api.
export function searchPage(query: SearchQuery, signal?: AbortSignal) {
  return clientRequest(
    { method: "GET", url: "/search", params: query, signal },
    productCardListSchema,
  );
}

import { clientRequest } from "@/lib/http/client-request";
import { productCardListSchema } from "@/validations/api/catalog/product-card-schema";
import type { ProductListQuery } from "@/types/api/catalog";

// Browser: one more page of a category listing (Load more, D-136), through /api.
export function listProducts(query: ProductListQuery, signal?: AbortSignal) {
  return clientRequest(
    { method: "GET", url: "/catalog/products", params: query, signal },
    productCardListSchema,
  );
}

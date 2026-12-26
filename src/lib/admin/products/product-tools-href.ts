import { listSearch } from "@/lib/admin/list/list-search";
import type { CollectionQuery } from "@/types/api/admin/product-tools";

export const productLabelsHref = (id: string, copies?: "stock") =>
  `/admin/products/${id}/labels${listSearch({ copies })}` as const;

export const collectionsHref = (
  query: Partial<CollectionQuery> = {},
  page = 1,
) => `/admin/collections${listSearch(query, page)}` as const;

export const collectionHref = (id: string) =>
  `/admin/collections/${id}` as const;

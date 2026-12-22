import { DEFAULT_PRODUCT_SORT } from "@/constants/admin/products";
import { listSearch } from "@/lib/admin/list/list-search";
import type { AdminProductQuery } from "@/types/api/admin/products";

// The query string of a products list view, defaults left out (short, shareable links).
export const productsSearch = (query: Partial<AdminProductQuery>, page = 1) =>
  listSearch(
    query.sort === DEFAULT_PRODUCT_SORT ? { ...query, sort: undefined } : query,
    page,
  );

// Staff URL of a products list page (the admin host has no /admin prefix).
export const productsHref = (query: Partial<AdminProductQuery>, page = 1) =>
  `/admin/products${productsSearch(query, page)}` as const;

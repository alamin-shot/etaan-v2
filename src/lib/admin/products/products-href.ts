import { DEFAULT_PRODUCT_SORT } from "@/constants/admin/products";
import type { AdminProductQuery } from "@/types/api/admin/products";

// The query string of a products list view, defaults left out (short, shareable links).
export function productsSearch(query: Partial<AdminProductQuery>, page = 1) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    if (name === "page" || value === undefined || value === "") continue;
    if (name === "sort" && value === DEFAULT_PRODUCT_SORT) continue;
    params.set(name, String(value));
  }
  if (page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `?${search}` : "";
}

// Staff URL of a products list page (the admin host has no /admin prefix).
export const productsHref = (query: Partial<AdminProductQuery>, page = 1) =>
  `/admin/products${productsSearch(query, page)}` as const;

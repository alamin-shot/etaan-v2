import { listSearch } from "@/lib/admin/list/list-search";
import type { ReturnQuery } from "@/types/api/admin/returns";

export const returnsHref = (query: Partial<ReturnQuery>, page = 1) =>
  `/admin/returns${listSearch(query, page)}` as const;

export const returnHref = (id: string) => `/admin/returns/${id}` as const;

import { listSearch } from "@/lib/admin/list/list-search";
import type { BinQuery } from "@/types/admin/items";

export const binHref = (query: Partial<BinQuery>, page = 1) =>
  `/admin/bin${listSearch(query, page)}` as const;

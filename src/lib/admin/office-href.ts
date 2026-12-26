import { listSearch } from "@/lib/admin/list/list-search";
import type { ExpenseQuery } from "@/types/api/admin/expenses";
import type { MediaQuery } from "@/types/api/admin/media";

export const expensesHref = (query: Partial<ExpenseQuery> = {}, page = 1) =>
  `/admin/expenses${listSearch(query, page)}` as const;

export const REPEATING_HREF = "/admin/expenses/repeating";

export const mediaHref = (query: Partial<MediaQuery> = {}, page = 1) =>
  `/admin/media${listSearch(query, page)}` as const;

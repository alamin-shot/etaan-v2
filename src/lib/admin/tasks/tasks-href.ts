import { listSearch } from "@/lib/admin/list/list-search";
import type { TaskQuery } from "@/types/admin/tasks";

export const tasksHref = (query: Partial<TaskQuery> = {}, page = 1) =>
  `/admin/tasks${listSearch(query, page)}` as const;

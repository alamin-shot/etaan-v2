import { LIST_PARAM } from "@/constants/admin/list";
import { nextSort } from "@/lib/admin/list/parse-sort";
import type { ListTools } from "@/types/admin/list-tools";

// The same filters, sorted by this column; page 1.
export function sortHref(
  { search, sort }: Pick<ListTools, "search" | "sort">,
  id: string,
) {
  const params = new URLSearchParams(search);
  params.set(LIST_PARAM.sort, nextSort(sort, id));
  return `?${params.toString()}` as const;
}

// A list's page link with the sorting, which its own href function doesn't know.
export function keepSort(
  href: `/admin/${string}`,
  tools: Pick<ListTools, "search"> | null,
): `/admin/${string}` {
  if (!tools) return href;
  const sort = new URLSearchParams(tools.search).get(LIST_PARAM.sort);
  if (!sort || href.includes("sort=")) return href;
  return `${href}${href.includes("?") ? "&" : "?"}sort=${encodeURIComponent(sort)}`;
}

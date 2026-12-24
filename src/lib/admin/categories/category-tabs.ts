import type { AdminCategoryRow } from "@/types/api/admin/categories";
import type { CategoryGroupRows } from "@/types/components/pages/admin-categories";
import type { RawSearchParams } from "@/types/params/listing";

// The rows in tree order → one tab per top row (Men, Women…); ?tab= picks one, else the first.
export function currentCategoryTab(
  items: readonly AdminCategoryRow[],
  { tab }: RawSearchParams,
) {
  const roots = items.filter((row) => row.depth === 0);
  return { roots, current: roots.find((row) => row.id === tab) ?? roots[0] };
}

// The rows of one tab: the top row on its own, then each group with everything under it.
export function categoryGroups(
  items: readonly AdminCategoryRow[],
  rootId: string,
) {
  const start = items.findIndex((row) => row.id === rootId);
  const groups: CategoryGroupRows[] = [];
  for (const [index, row] of items.slice(start).entries()) {
    if (row.depth === 0 && index > 0) break;
    const last = groups.at(-1);
    if (row.depth > 1 && last) last.rows.push(row);
    else groups.push({ head: row, rows: [] });
  }
  return groups;
}

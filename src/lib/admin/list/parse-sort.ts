import { SORT_DESC_PREFIX } from "@/constants/admin/list";
import type { ListSort } from "@/types/components/shared/admin-list";

// "?sort=-updated" → { id: "updated", direction: "desc" }; empty → none (the server default).
export function parseSort(value: string | null): ListSort | undefined {
  if (!value) return undefined;
  const desc = value.startsWith(SORT_DESC_PREFIX);
  const id = desc ? value.slice(SORT_DESC_PREFIX.length) : value;
  return id ? { id, direction: desc ? "desc" : "asc" } : undefined;
}

// Clicking a column: first ascending, then descending, then ascending again.
export function nextSort(current: ListSort | undefined, id: string) {
  const desc = current?.id === id && current.direction === "asc";
  return desc ? `${SORT_DESC_PREFIX}${id}` : id;
}

// Rows shown on this page: "Showing 51–100 of 312" (0–0 when empty).
export function pageRange(page: number, pageSize: number, total: number) {
  if (total === 0) return { from: 0, to: 0 };
  const from = (page - 1) * pageSize + 1;
  return { from: Math.min(from, total), to: Math.min(page * pageSize, total) };
}

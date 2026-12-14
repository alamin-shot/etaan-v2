import type { Pagination } from "@/types/api/pagination";

// Page-based slice + `meta.pagination` (API-CONTRACTS). A page past the end is empty, not an error.
export function paginate<T>(
  items: readonly T[],
  page: number,
  pageSize: number,
) {
  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const pagination: Pagination = { page, pageSize, total, totalPages };
  return { items: items.slice(start, start + pageSize), pagination };
}

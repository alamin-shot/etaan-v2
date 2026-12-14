// Page numbers to show: always first and last, the current page with one neighbour each side,
// and "gap" where pages are skipped. Example (page 6 of 12): 1 … 5 6 7 … 12.
export function pageRange(
  page: number,
  totalPages: number,
): (number | "gap")[] {
  if (totalPages <= 7)
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  if (page <= 3) [2, 3, 4].forEach((p) => pages.add(p));
  if (page >= totalPages - 2)
    [totalPages - 3, totalPages - 2, totalPages - 1].forEach((p) =>
      pages.add(p),
    );
  const sorted = [...pages]
    .filter((p) => p >= 1 && p <= totalPages)
    .sort((a, b) => a - b);
  return sorted.flatMap((p, i) => {
    const previous = sorted[i - 1];
    return previous !== undefined && p - previous > 1
      ? (["gap", p] as const)
      : [p];
  });
}

// Phone version (fits 360 px with 44 px targets): first, current and last only. Example: 1 … 6 … 12.
export function pageRangeCompact(
  page: number,
  totalPages: number,
): (number | "gap")[] {
  const pages = [...new Set([1, page, totalPages])].sort((a, b) => a - b);
  return pages.flatMap((p, i) => {
    const previous = pages[i - 1];
    return previous !== undefined && p - previous > 1
      ? (["gap", p] as const)
      : [p];
  });
}

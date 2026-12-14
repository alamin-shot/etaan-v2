import { MAX_RESTORED_PAGE } from "@/constants/catalog/listing";

// Pages to render on load for `?page=n`: 1..n, capped (D-217), never past the last page.
export function restoredPages(page: number, totalPages?: number) {
  const last = Math.min(page, MAX_RESTORED_PAGE, totalPages ?? page);
  return Array.from({ length: Math.max(last, 1) }, (_, index) => index + 1);
}

import "server-only";

import { staffTime } from "@/lib/date/staff-time";
import { formatMoney } from "@/lib/money/format-money";
import type { AdminProductRow } from "@/types/api/admin/products";
import type { ProductTableRow } from "@/types/components/pages/admin-products";

// Thumbnails that can be on the first screen load at once, the rest when scrolled to.
const EAGER_ROWS = 4;

// Words price and date on the server, so the client table shows exactly what was rendered.
export const displayRows = (
  rows: readonly AdminProductRow[],
  today: string,
): ProductTableRow[] =>
  rows.map((row, index) => ({
    ...row,
    eager: index < EAGER_ROWS,
    priceText: formatMoney(row.price.amount),
    updated: staffTime(row.updatedAt, today),
  }));

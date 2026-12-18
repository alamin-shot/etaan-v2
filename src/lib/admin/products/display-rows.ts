import "server-only";

import { formatDateTime } from "@/lib/date/format-date-time";
import { formatMoney } from "@/lib/money/format-money";
import type { AdminProductRow } from "@/types/api/admin/products";
import type { ProductTableRow } from "@/types/components/pages/admin-products";

// Words price and date on the server, so the client table shows exactly what was rendered.
export const displayRows = (
  rows: readonly AdminProductRow[],
): ProductTableRow[] =>
  rows.map((row) => ({
    ...row,
    priceText: formatMoney(row.price.amount),
    updatedText: formatDateTime(row.updatedAt),
  }));

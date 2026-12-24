import "server-only";

import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { staffTime } from "@/lib/date/staff-time";
import { formatMoney } from "@/lib/money/format-money";
import type { AdminOrderRow } from "@/types/api/admin/orders";
import type { OrderTableRow } from "@/types/components/pages/admin-orders";

// Words money, date and phone on the server, so the client table shows exactly what was rendered.
export const displayOrderRows = (
  rows: readonly AdminOrderRow[],
  today: string,
): OrderTableRow[] =>
  rows.map((row) => ({
    ...row,
    phoneText: toLocalPhone(row.customer.phone),
    placed: staffTime(row.placedAt, today),
    totalText: formatMoney(row.total.amount),
  }));

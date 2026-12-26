import "server-only";

import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { staffTime } from "@/lib/date/staff-time";
import { choiceName } from "@/lib/admin/lists/choice-name";
import { formatMoney } from "@/lib/money/format-money";
import type { AdminOrderRow } from "@/types/api/admin/orders";
import type {
  OrderDeskChoices,
  OrderTableRow,
} from "@/types/components/pages/admin-orders";

// Words money, date, phone, source and labels on the server, so the client table shows exactly what
// was rendered. `desk`: left out where only the basics show.
export const displayOrderRows = (
  rows: readonly AdminOrderRow[],
  today: string,
  desk?: Pick<OrderDeskChoices, "t" | "tags"> | null,
): OrderTableRow[] =>
  rows.map((row) => ({
    ...row,
    phoneText: toLocalPhone(row.customer.phone),
    placed: staffTime(row.placedAt, today),
    totalText: formatMoney(row.total.amount),
    sourceText: desk && row.source ? desk.t.source[row.source] : undefined,
    tagTexts: desk
      ? (row.tags ?? []).map((tag) => choiceName(desk.tags, tag))
      : [],
  }));

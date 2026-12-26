import {
  REPORT_MONEY_COLUMNS,
  REPORT_RATE_COLUMNS,
} from "@/constants/admin/reports";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { ReportColumn, ReportRow } from "@/types/api/admin/reports";
import type { ReportsText } from "@/types/components/pages/admin-reports";

export const isMoneyColumn = (column: ReportColumn) =>
  REPORT_MONEY_COLUMNS.some((money) => money === column);

const isRate = (column: ReportColumn) =>
  REPORT_RATE_COLUMNS.some((rate) => rate === column);

const numberFormat = new Intl.NumberFormat("en-IN");

// One value as staff read it: "৳1,250", "3 (12%)", "XL".
export function reportCell(
  row: Pick<ReportRow, string>,
  column: ReportColumn,
  t: ReportsText,
) {
  const value = row[column];
  if (typeof value !== "number") return value ?? "–";
  if (isMoneyColumn(column)) return formatMoney(value);
  const all = row.orders ?? row.parcels;
  return isRate(column) && typeof all === "number" && all > 0
    ? fill(t.rate, { count: value, percent: Math.round((value / all) * 100) })
    : numberFormat.format(value);
}

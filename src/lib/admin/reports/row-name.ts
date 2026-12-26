import { COURIER_NAMES } from "@/constants/orders/courier-names";
import { COURIERS } from "@/constants/orders/order-status";
import { formatIsoDate } from "@/lib/date/format-date";
import type { ReportKind, ReportRow } from "@/types/api/admin/reports";
import type { ReportsText } from "@/types/components/pages/admin-reports";

// The first column: a readable day, the courier's name, or the backend's label.
export function rowName(
  { key, label }: Pick<ReportRow, "key" | "label">,
  kind: ReportKind,
  t: ReportsText,
) {
  if (kind.endsWith("-by-day") && /^\d{4}-\d{2}-\d{2}$/.test(key))
    return formatIsoDate(key, { dateStyle: "medium" });
  const courier = COURIERS.find((id) => kind === "couriers" && id === key);
  return courier ? (COURIER_NAMES[courier] ?? t.other) : label;
}

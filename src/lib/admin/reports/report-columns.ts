import { REPORT_COLUMNS } from "@/constants/admin/reports";
import type {
  Report,
  ReportColumn,
  ReportPeriod,
} from "@/types/api/admin/reports";

// The columns to show. Stock: colour and size only inside one product; the backend leaves the value
// out for staff who may not see costs.
export function reportColumns(
  { kind, product }: Pick<ReportPeriod, "kind" | "product">,
  { totals }: Pick<Report, "totals">,
): readonly ReportColumn[] {
  const all: readonly ReportColumn[] = REPORT_COLUMNS[kind];
  if (kind !== "stock") return all;
  return all.filter((column) => {
    if (column === "value") return "value" in totals;
    return product ? true : column !== "colour" && column !== "size";
  });
}

import Papa from "papaparse";

import { csvSafe } from "@/lib/admin/csv-safe";
import { isMoneyColumn } from "@/lib/admin/reports/report-cell";
import { reportColumns } from "@/lib/admin/reports/report-columns";
import type { Report, ReportPeriod } from "@/types/api/admin/reports";

// A report → CSV text: plain numbers, money in whole Taka, so a spreadsheet can add them up.
export function reportCsv(
  report: Pick<Report, "rows" | "totals">,
  period: Pick<ReportPeriod, "kind" | "product">,
) {
  const { rows } = report;
  const columns = reportColumns(period, report);
  return Papa.unparse({
    fields: [
      "key",
      "name",
      ...columns.map((c) => (isMoneyColumn(c) ? `${c}_taka` : c)),
    ],
    data: rows.map((row) =>
      [
        row.key,
        row.label,
        ...columns.map((column) => {
          const value = row[column];
          return typeof value === "number" && isMoneyColumn(column)
            ? String(value / 100)
            : String(value ?? "");
        }),
      ].map(csvSafe),
    ),
  });
}

import Papa from "papaparse";

import { REPORT_COLUMNS } from "@/constants/admin/reports";
import { csvSafe } from "@/lib/admin/csv-safe";
import { isMoneyColumn } from "@/lib/admin/reports/report-cell";
import type { Report, ReportKind } from "@/types/api/admin/reports";

// A report → CSV text: plain numbers, money in whole Taka, so a spreadsheet can add them up.
export function reportCsv({ rows }: Pick<Report, "rows">, kind: ReportKind) {
  const columns = REPORT_COLUMNS[kind];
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

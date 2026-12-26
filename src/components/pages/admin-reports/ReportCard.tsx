import { reportCell } from "@/lib/admin/reports/report-cell";
import type { ReportCardProps } from "@/types/components/pages/admin-reports";

// One row on a phone: its name, then every number with its label.
export function ReportCard({ row, name, columns, t }: ReportCardProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-semibold break-words">{name}</p>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-1">
        {columns.map((column) => (
          <div key={column} className="flex flex-wrap justify-between gap-x-2">
            <dt className="text-fg-muted">{t.columns[column]}</dt>
            <dd className="tabular-nums">{reportCell(row, column, t)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

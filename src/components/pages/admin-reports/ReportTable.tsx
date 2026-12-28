import { ReportCard } from "./ReportCard";
import { RowLink } from "@/components/shared/admin";
import { AdminList, ListEmpty } from "@/components/shared/admin/list";
import { FormAlert } from "@/components/shared/form";
import { REPORT_TEXT_COLUMNS } from "@/constants/admin/reports";
import { reportCell } from "@/lib/admin/reports/report-cell";
import { reportColumns } from "@/lib/admin/reports/report-columns";
import { reportsHref } from "@/lib/admin/reports/reports-href";
import { rowName } from "@/lib/admin/reports/row-name";
import type { ReportColumn } from "@/types/api/admin/reports";
import type { ReportTableProps } from "@/types/components/pages/admin-reports";

const isText = (column: ReportColumn) =>
  REPORT_TEXT_COLUMNS.some((text) => text === column);

// The total first, then one row each; all on the server.
export function ReportTable({ report, period, admin, t }: ReportTableProps) {
  const { kind } = period;
  const columns = reportColumns(period, report);
  const total = { ...report.totals, key: "total", label: t.total };
  const name = (row: { key: string; label: string }) =>
    row.key === total.key ? t.total : rowName(row, kind, t);
  // A product of the stock report opens its colours and sizes.
  const cell = (row: { key: string; label: string }) =>
    kind === "stock" && !period.product && row.key !== total.key ? (
      <RowLink href={reportsHref({ ...period, product: row.key })}>
        {name(row)}
      </RowLink>
    ) : (
      name(row)
    );
  return (
    <>
      {report.truncated ? (
        <FormAlert tone="info">{t.truncated}</FormAlert>
      ) : null}
      <AdminList
        caption={t.kinds[kind]}
        rows={report.rows.length ? [total, ...report.rows] : []}
        rowId={(row) => row.key}
        rowName={name}
        columns={[
          {
            id: "name",
            header: t.first[kind],
            cell: (row) => <span className="font-semibold">{cell(row)}</span>,
          },
          ...columns.map((column) => ({
            id: column,
            header: t.columns[column],
            align: isText(column) ? ("start" as const) : ("end" as const),
            cell: (row: typeof total) => (
              <span className="tabular-nums">{reportCell(row, column, t)}</span>
            ),
          })),
        ]}
        card={(row) => (
          <ReportCard row={row} name={cell(row)} columns={columns} t={t} />
        )}
        empty={<ListEmpty text={t.empty} />}
        t={admin.list}
      />
    </>
  );
}

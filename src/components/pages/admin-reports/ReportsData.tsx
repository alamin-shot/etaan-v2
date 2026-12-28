import { connection } from "next/server";

import { ReportControls } from "./ReportControls";
import { ReportTable } from "./ReportTable";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { reportPeriod } from "@/lib/admin/reports/report-period";
import { isProfitReport, reportKinds } from "@/lib/admin/reports/report-kinds";
import { reportsHref } from "@/lib/admin/reports/reports-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { todayInDhaka } from "@/lib/date/iso-date";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  reportQuerySchema,
  reportSchema,
} from "@/validations/api/admin/report-schemas";
import type { ReportQuery } from "@/types/api/admin/reports";
import type { ReportsViewProps } from "@/types/components/pages/admin-reports";

// The chosen report for the chosen days.
export async function ReportsData({ searchParams }: ReportsViewProps) {
  await connection();
  const asked = parseListParams(reportQuerySchema, await searchParams);
  const { permissions } = await requirePermission(
    "reports.view",
    reportsHref(asked),
  );
  const kinds = reportKinds(permissions);
  // A profit report this person may not open: the first report instead.
  const query: ReportQuery = kinds.includes(asked.kind)
    ? asked
    : { ...asked, kind: "sales-by-day" };
  const period = reportPeriod(query, todayInDhaka());
  const { kind, from, to } = period;
  const [admin, t, result] = await Promise.all([
    getDictionary("admin"),
    getDictionary("adminReports"),
    staffData(
      { method: "GET", path: `/admin/reports/${kind}`, query: { from, to } },
      reportSchema,
    ),
  ]);
  const text = { period, admin, t };
  return (
    <>
      <ReportControls
        {...text}
        kinds={kinds}
        canExport={permissions.includes("reports.export")}
      />
      {isProfitReport(kind) ? (
        <p className="text-sm text-fg-muted">
          {t.undelivered} {t.noCost}
        </p>
      ) : null}
      <ReportTable {...text} report={pageData(result, "Report")} />
    </>
  );
}

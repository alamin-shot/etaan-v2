import "server-only";

import type { NextRequest } from "next/server";

import { reportCsv } from "@/lib/admin/reports/report-csv";
import { reportPeriod } from "@/lib/admin/reports/report-period";
import { reportRequest } from "@/lib/admin/reports/report-request";
import { staffCsvExport } from "@/lib/api-handlers/admin/staff-csv-export";
import { todayInDhaka } from "@/lib/date/iso-date";
import {
  reportQuerySchema,
  reportSchema,
} from "@/validations/api/admin/report-schemas";

// GET /admin/reports/export?kind&from&to → the same rows as a CSV file. reports.export.
export const staffReportExport = (request: NextRequest) =>
  staffCsvExport(request, {
    module: "reports",
    permission: "reports.export",
    query: reportQuerySchema,
    result: reportSchema,
    read: (query) => {
      const { path, query: asked } = reportRequest(
        reportPeriod(query, todayInDhaka()),
      );
      return { path, query: { ...asked, export: true } };
    },
    file: (report, query) => {
      const period = reportPeriod(query, todayInDhaka());
      const { kind, from, to } = period;
      return { csv: reportCsv(report, period), name: `${kind}-${from}-${to}` };
    },
  });

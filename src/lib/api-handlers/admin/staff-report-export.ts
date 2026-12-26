import "server-only";

import type { NextRequest } from "next/server";

import { reportCsv } from "@/lib/admin/reports/report-csv";
import { reportPeriod } from "@/lib/admin/reports/report-period";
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
      const { kind, from, to } = reportPeriod(query, todayInDhaka());
      return {
        path: `/admin/reports/${kind}`,
        query: { from, to, export: true },
      };
    },
    file: (report, query) => {
      const { kind, from, to } = reportPeriod(query, todayInDhaka());
      return { csv: reportCsv(report, kind), name: `${kind}-${from}-${to}` };
    },
  });

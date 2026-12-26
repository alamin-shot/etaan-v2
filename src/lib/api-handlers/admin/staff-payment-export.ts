import "server-only";

import type { NextRequest } from "next/server";

import { PAYMENT_EXPORT_COLUMNS } from "@/constants/admin/billing";
import { csvTable } from "@/lib/admin/csv-table";
import { staffCsvExport } from "@/lib/api-handlers/admin/staff-csv-export";
import { todayInDhaka } from "@/lib/date/iso-date";
import {
  paymentExportQuerySchema,
  paymentExportSchema,
} from "@/validations/api/admin/billing-list-schemas";

// GET /admin/billing/payments/export?…: the payments the filters show, as a CSV file. billing.export.
export const staffPaymentExport = (request: NextRequest) =>
  staffCsvExport(request, {
    module: "billing",
    permission: "billing.export",
    query: paymentExportQuerySchema,
    result: paymentExportSchema,
    read: (query) => ({ path: "/admin/payments/export", query }),
    file: ({ items }) => ({
      csv: csvTable(
        PAYMENT_EXPORT_COLUMNS,
        items.map((row) => ({ ...row, order: row.order?.number })),
      ),
      name: `payments-${todayInDhaka()}`,
    }),
  });

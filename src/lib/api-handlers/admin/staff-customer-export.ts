import "server-only";

import type { NextRequest } from "next/server";

import { CUSTOMER_EXPORT_COLUMNS } from "@/constants/admin/customers";
import { csvTable } from "@/lib/admin/csv-table";
import { staffCsvExport } from "@/lib/api-handlers/admin/staff-csv-export";
import { todayInDhaka } from "@/lib/date/iso-date";
import {
  customerExportQuerySchema,
  customerExportSchema,
} from "@/validations/api/admin/customer-export-schema";

// GET /admin/customers/export?…: the customers the filters show, as a CSV file. customers.export:
// the owner only, these are people's phone numbers (D-149).
export const staffCustomerExport = (request: NextRequest) =>
  staffCsvExport(request, {
    module: "customers",
    permission: "customers.export",
    query: customerExportQuerySchema,
    result: customerExportSchema,
    read: (query) => ({ path: "/admin/customers/export", query }),
    file: ({ items }) => ({
      csv: csvTable(
        CUSTOMER_EXPORT_COLUMNS,
        items.map((row) => ({
          ...row,
          group: row.group ?? "",
          tags: (row.tags ?? []).join("|"),
        })),
      ),
      name: `customers-${todayInDhaka()}`,
    }),
  });

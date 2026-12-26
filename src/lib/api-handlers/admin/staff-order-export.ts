import "server-only";

import type { NextRequest } from "next/server";

import { ORDER_EXPORT_COLUMNS } from "@/constants/admin/order-desk";
import { csvTable } from "@/lib/admin/csv-table";
import { staffCsvExport } from "@/lib/api-handlers/admin/staff-csv-export";
import { todayInDhaka } from "@/lib/date/iso-date";
import {
  orderExportQuerySchema,
  orderExportSchema,
} from "@/validations/api/admin/order-export-schemas";

// GET /admin/orders/export?…: the orders the filters show, as a CSV file. orders.export.
export const staffOrderExport = (request: NextRequest) =>
  staffCsvExport(request, {
    module: "orderDesk",
    permission: "orders.export",
    query: orderExportQuerySchema,
    result: orderExportSchema,
    read: (query) => ({ path: "/admin/orders/export", query }),
    file: ({ items }) => ({
      csv: csvTable(ORDER_EXPORT_COLUMNS, items),
      name: `orders-${todayInDhaka()}`,
    }),
  });

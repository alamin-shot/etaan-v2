import "server-only";

import { listFile } from "@/lib/api-handlers/admin/list-file";
import {
  discountListSchema,
  discountQuerySchema,
} from "@/validations/api/admin/discount-schemas";
import {
  expenseListSchema,
  expenseQuerySchema,
} from "@/validations/api/admin/expense-schemas";
import {
  purchaseListSchema,
  purchaseQuerySchema,
} from "@/validations/api/admin/purchase-schemas";
import {
  returnListSchema,
  returnQuerySchema,
} from "@/validations/api/admin/return-schemas";
import {
  supplierListSchema,
  supplierQuerySchema,
} from "@/validations/api/admin/supplier-schemas";
import type { ListFile } from "@/types/admin/list-export";
import type { ExportList } from "@/types/admin/list-tools";

// The columns of each file. Money stands in whole Taka (csvTable).
export const LIST_FILES: Record<ExportList, ListFile> = {
  suppliers: listFile("suppliers", {
    path: "/admin/suppliers",
    query: supplierQuerySchema,
    schema: supplierListSchema,
    columns: ["name", "phone", "active", "purchases", "spent", "lastPurchase"],
    cells: (row) => ({ ...row, lastPurchase: row.lastPurchaseAt }),
  }),
  purchases: listFile("purchases", {
    path: "/admin/purchases",
    query: purchaseQuerySchema,
    schema: purchaseListSchema,
    columns: ["number", "date", "supplier", "pieces", "total", "status"],
    cells: (row) => ({ ...row, supplier: row.supplier.name }),
  }),
  expenses: listFile("expenses", {
    path: "/admin/expenses",
    query: expenseQuerySchema,
    schema: expenseListSchema,
    columns: ["date", "category", "amount", "note", "by"],
    cells: (row) => row,
  }),
  discounts: listFile("discounts", {
    path: "/admin/discounts",
    query: discountQuerySchema,
    schema: discountListSchema,
    columns: ["code", "kind", "status", "used", "givenAway", "starts", "ends"],
    cells: (row) => ({ ...row, starts: row.startsAt, ends: row.endsAt }),
  }),
  returns: listFile("returns", {
    path: "/admin/returns",
    query: returnQuerySchema,
    schema: returnListSchema,
    columns: ["number", "created", "order", "kind", "status", "items"],
    cells: (row) => ({
      ...row,
      created: row.createdAt,
      order: row.orderNumber,
      items: row.itemCount,
    }),
  }),
};

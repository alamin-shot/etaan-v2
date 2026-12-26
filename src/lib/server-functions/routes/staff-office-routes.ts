import "server-only";

import { z } from "zod";

import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  expenseSchema,
  expenseUpdateSchema,
  expenseWriteSchema,
} from "@/validations/api/admin/expense-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const none = z.undefined();
const expense = { module: "expenses", result: expenseSchema } as const;

// Expenses and the photo library (BACKEND-ADMIN §18).
export const STAFF_OFFICE_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...expense,
    method: "POST",
    pattern: "/expenses",
    permission: "expenses.create",
    body: expenseWriteSchema,
    keyed: true,
  }),
  moduleWrite({
    ...expense,
    method: "PATCH",
    pattern: "/expenses/:id",
    permission: "expenses.edit",
    body: expenseUpdateSchema,
  }),
  moduleWrite({
    module: "expenses",
    method: "DELETE",
    pattern: "/expenses/:id",
    permission: "expenses.delete",
    result: none,
  }),
  moduleWrite({
    module: "media",
    method: "DELETE",
    pattern: "/media/:id",
    permission: "media.delete",
    result: none,
  }),
];

import "server-only";

import { z } from "zod";

import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  repeatingExpenseSchema,
  repeatingUpdateSchema,
  repeatingWriteSchema,
} from "@/validations/api/admin/repeating-expense-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const part = { module: "repeating" } as const;

// Expenses that repeat every month (BACKEND-ADMIN §29).
export const STAFF_REPEATING_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...part,
    method: "POST",
    pattern: "/repeating-expenses",
    permission: "expenses.create",
    body: repeatingWriteSchema,
    result: repeatingExpenseSchema,
    keyed: true,
  }),
  moduleWrite({
    ...part,
    method: "PATCH",
    pattern: "/repeating-expenses/:id",
    permission: "expenses.edit",
    body: repeatingUpdateSchema,
    result: repeatingExpenseSchema,
  }),
  moduleWrite({
    ...part,
    method: "DELETE",
    pattern: "/repeating-expenses/:id",
    permission: "expenses.delete",
    result: z.undefined(),
  }),
];

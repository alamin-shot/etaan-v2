import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { expenseSchema } from "@/validations/api/admin/expense-schemas";
import type { ExpenseUpdate, ExpenseWrite } from "@/types/api/admin/expenses";

// Expenses (BACKEND-ADMIN §18).
export const addExpense = (data: ExpenseWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/expenses", data, idempotencyKey },
    expenseSchema,
  );

export const updateExpense = (id: string, data: ExpenseUpdate) =>
  adminRequest(
    { method: "PATCH", url: `/expenses/${id}`, data },
    expenseSchema,
  );

export const deleteExpense = (id: string) =>
  adminRequest({ method: "DELETE", url: `/expenses/${id}` }, z.undefined());

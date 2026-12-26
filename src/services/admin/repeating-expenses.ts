import { z } from "zod";

import { adminRequest } from "@/lib/admin/http/admin-request";
import { repeatingExpenseSchema } from "@/validations/api/admin/repeating-expense-schemas";
import type {
  RepeatingUpdate,
  RepeatingWrite,
} from "@/types/api/admin/repeating-expenses";

const url = "/repeating-expenses";

// Expenses that repeat every month (BACKEND-ADMIN §29).
export const addRepeating = (data: RepeatingWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url, data, idempotencyKey },
    repeatingExpenseSchema,
  );

export const updateRepeating = (id: string, data: RepeatingUpdate) =>
  adminRequest(
    { method: "PATCH", url: `${url}/${id}`, data },
    repeatingExpenseSchema,
  );

export const deleteRepeating = (id: string) =>
  adminRequest({ method: "DELETE", url: `${url}/${id}` }, z.undefined());

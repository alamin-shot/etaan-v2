import { z } from "zod";

import { EXPENSE_NOTE_MAX } from "@/constants/admin/expenses";
import { todayInDhaka } from "@/lib/date/iso-date";
import type { Messages } from "@/types/i18n/messages";

export const createExpenseFormSchema = (
  t: Messages["adminOffice"]["expenses"]["errors"],
) =>
  z.object({
    category: z.string().min(1, t.category),
    date: z
      .string()
      .refine((day) => day !== "" && day <= todayInDhaka(), t.date),
    amount: z
      .number()
      .nullable()
      .refine((value): boolean => (value ?? 0) > 0, t.amount),
    note: z.string().trim().max(EXPENSE_NOTE_MAX, t.note),
  });

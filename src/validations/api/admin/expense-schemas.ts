import { z } from "zod";

import { EXPENSE_NOTE_MAX } from "@/constants/admin/expenses";
import { choiceIdSchema } from "@/validations/api/admin/choice-list-schemas";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import { moneySchema } from "@/validations/api/common-schemas";

const version = z.int().positive();
const category = choiceIdSchema;

export const expenseQuerySchema = z.object({
  category: emptyIsUnset(category),
  from: emptyIsUnset(z.iso.date()),
  to: emptyIsUnset(z.iso.date()),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

export const expenseWriteSchema = z.object({
  date: z.iso.date(),
  category,
  /** Poisha. */
  amount: z.int().positive(),
  note: z.string().trim().max(EXPENSE_NOTE_MAX),
});
export const expenseUpdateSchema = expenseWriteSchema.extend({ version });

export const expenseSchema = z.object({
  id: z.string().min(1).max(120),
  date: z.iso.date(),
  category,
  amount: moneySchema,
  note: z.string(),
  by: z.string(),
  version,
});

// GET /admin/expenses (BACKEND-ADMIN §18): newest day first; `sum`: of all pages.
export const expenseListSchema = listOf(expenseSchema).extend({
  sum: moneySchema,
});

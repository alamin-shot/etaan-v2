import { z } from "zod";

import { REPEAT_DAY_MAX } from "@/constants/admin/expenses";
import {
  expenseSchema,
  expenseWriteSchema,
} from "@/validations/api/admin/expense-schemas";

const day = z.int().min(1).max(REPEAT_DAY_MAX);

// An expense that is added by itself each month (BACKEND-ADMIN §29).
export const repeatingWriteSchema = expenseWriteSchema
  .omit({ date: true })
  .extend({ day, active: z.boolean() });
export const repeatingUpdateSchema = repeatingWriteSchema.extend({
  version: z.int().positive(),
});

export const repeatingExpenseSchema = expenseSchema
  .omit({ date: true, by: true })
  .extend({
    day,
    active: z.boolean(),
    /** The next day it is added; null while it is paused. */
    nextOn: z.iso.date().nullable(),
  });
/** GET /admin/repeating-expenses: by day of the month, no pages. */
export const repeatingListSchema = z.object({
  items: z.array(repeatingExpenseSchema),
});

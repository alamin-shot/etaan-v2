import type { z } from "zod";

import type {
  repeatingExpenseSchema,
  repeatingUpdateSchema,
  repeatingWriteSchema,
} from "@/validations/api/admin/repeating-expense-schemas";

export type RepeatingExpense = z.output<typeof repeatingExpenseSchema>;
export type RepeatingWrite = z.output<typeof repeatingWriteSchema>;
export type RepeatingUpdate = z.output<typeof repeatingUpdateSchema>;

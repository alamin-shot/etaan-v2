import type { z } from "zod";

import type {
  expenseListSchema,
  expenseQuerySchema,
  expenseSchema,
  expenseUpdateSchema,
  expenseWriteSchema,
} from "@/validations/api/admin/expense-schemas";

export type ExpenseQuery = z.output<typeof expenseQuerySchema>;
export type Expense = z.output<typeof expenseSchema>;
export type ExpenseList = z.output<typeof expenseListSchema>;
export type ExpenseWrite = z.output<typeof expenseWriteSchema>;
export type ExpenseUpdate = z.output<typeof expenseUpdateSchema>;

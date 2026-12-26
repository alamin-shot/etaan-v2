import { z } from "zod";

import { REPEAT_DAY_MAX } from "@/constants/admin/expenses";
import { createExpenseFormSchema } from "@/validations/admin/expense-form-schema";
import type { Messages } from "@/types/i18n/messages";

export const createRepeatingFormSchema = (
  t: Messages["adminOffice"]["repeating"]["errors"],
) =>
  createExpenseFormSchema({ ...t, date: "" })
    .omit({ date: true })
    .extend({
      day: z
        .string()
        .refine(
          (day) => Number(day) >= 1 && Number(day) <= REPEAT_DAY_MAX,
          t.day,
        ),
      active: z.boolean(),
    });

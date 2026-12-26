import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createPasswordFormSchema,
  createProfileFormSchema,
} from "@/validations/admin/account-form-schemas";
import type { cardsFormSchema } from "@/validations/admin/cards-form-schema";
import type { createExpenseFormSchema } from "@/validations/admin/expense-form-schema";
import type { createRepeatingFormSchema } from "@/validations/admin/repeating-form-schema";

export type OfficeText = Messages["adminOffice"];
export type ExpenseFormValues = z.infer<
  ReturnType<typeof createExpenseFormSchema>
>;
export type RepeatingFormValues = z.infer<
  ReturnType<typeof createRepeatingFormSchema>
>;
export type CardsFormValues = z.infer<typeof cardsFormSchema>;
export type ProfileFormValues = z.infer<
  ReturnType<typeof createProfileFormSchema>
>;
export type PasswordFormValues = z.infer<
  ReturnType<typeof createPasswordFormSchema>
>;

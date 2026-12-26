import type { OfficeText } from "@/types/forms/admin-office";

const account = () => import("@/validations/admin/account-form-schemas");

export const loadExpenseFormSchema = async (
  t: OfficeText["expenses"]["errors"],
) =>
  (
    await import("@/validations/admin/expense-form-schema")
  ).createExpenseFormSchema(t);

export const loadCardsFormSchema = async () =>
  (await import("@/validations/admin/cards-form-schema")).cardsFormSchema;

export const loadProfileFormSchema = async (
  t: OfficeText["account"]["errors"],
) => (await account()).createProfileFormSchema(t);

export const loadPasswordFormSchema = async (
  t: OfficeText["account"]["errors"],
) => (await account()).createPasswordFormSchema(t);

export const loadRepeatingFormSchema = async (
  t: OfficeText["repeating"]["errors"],
) =>
  (
    await import("@/validations/admin/repeating-form-schema")
  ).createRepeatingFormSchema(t);

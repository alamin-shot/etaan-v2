import type { TextFormRules } from "@/types/forms/admin-text";

export const loadTextFormSchema = async (rules: TextFormRules) =>
  (await import("@/validations/admin/text-form-schemas")).createTextFormSchema(
    rules,
  );

import type { ChoiceListRules } from "@/types/forms/admin-lists";

export const loadChoiceListSchema = async (rules: ChoiceListRules) =>
  (
    await import("@/validations/admin/choice-list-form-schema")
  ).createChoiceListSchema(rules);

import type { RefundFormRules, ReturnErrors } from "@/types/forms/admin-return";

const forms = () => import("@/validations/admin/return-form-schemas");

export const loadReturnFormSchema = async (t: ReturnErrors) =>
  (await forms()).createReturnFormSchema(t);

export const loadRefundFormSchema = async (rules: RefundFormRules) =>
  (await forms()).createRefundFormSchema(rules);

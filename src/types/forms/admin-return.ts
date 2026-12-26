import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createRefundFormSchema,
  createReturnFormSchema,
} from "@/validations/admin/return-form-schemas";

export type ReturnsText = Messages["adminReturns"];
export type ReturnErrors = ReturnsText["errors"];
export type RefundFormRules = { max: number; t: ReturnErrors };
export type ReturnFormValues = z.infer<
  ReturnType<typeof createReturnFormSchema>
>;
export type RefundFormValues = z.infer<
  ReturnType<typeof createRefundFormSchema>
>;
export type ReceiveFormValues = {
  lines: { lineId: string; restock: boolean }[];
};

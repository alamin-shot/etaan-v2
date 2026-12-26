import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createInvoiceSettingsSchema,
  createPaymentFormSchema,
  createPayoutFormSchema,
} from "@/validations/admin/billing-form-schemas";

export type BillingText = Messages["adminBilling"];
export type BillingErrors = BillingText["errors"];
export type PaymentFormValues = z.infer<
  ReturnType<typeof createPaymentFormSchema>
>;
export type PayoutFormValues = z.infer<
  ReturnType<typeof createPayoutFormSchema>
>;
export type InvoiceSettingsValues = z.infer<
  ReturnType<typeof createInvoiceSettingsSchema>
>;

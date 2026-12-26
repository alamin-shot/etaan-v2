import type { BillingErrors } from "@/types/forms/admin-billing";

const forms = () => import("@/validations/admin/billing-form-schemas");

export const loadPaymentFormSchema = async (t: BillingErrors) =>
  (await forms()).createPaymentFormSchema(t);

export const loadPayoutFormSchema = async (t: BillingErrors) =>
  (await forms()).createPayoutFormSchema(t);

export const loadInvoiceSettingsSchema = async (t: BillingErrors) =>
  (await forms()).createInvoiceSettingsSchema(t);

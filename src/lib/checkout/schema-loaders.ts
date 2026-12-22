import type { CheckoutMessages } from "@/types/forms/checkout";

// Module-level loaders for the checkout form schemas: imported on the first check (§3.1).
export const loadAddressSchema = async (t: CheckoutMessages) =>
  (
    await import("@/validations/checkout/address-form-schema")
  ).createAddressFormSchema(t);

export const loadPaymentSchema = async () =>
  (await import("@/validations/api/checkout/checkout-schemas"))
    .paymentMethodSchema;

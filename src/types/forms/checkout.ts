import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type { createAddressFormSchema } from "@/validations/checkout/address-form-schema";
import type { paymentMethodSchema } from "@/validations/api/checkout/checkout-schemas";

export type CheckoutMessages = Messages["checkout"];

export type AddressFormValues = z.infer<
  ReturnType<typeof createAddressFormSchema>
>;

export type PaymentFormValues = z.infer<typeof paymentMethodSchema>;

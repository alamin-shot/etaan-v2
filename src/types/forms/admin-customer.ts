import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createCustomerEditSchema,
  createCustomerNewSchema,
} from "@/validations/admin/customer-form-schemas";

export type CustomerErrors = Messages["adminCustomers"]["errors"];
export type CustomerEditValues = z.infer<
  ReturnType<typeof createCustomerEditSchema>
>;
export type CustomerNewValues = z.infer<
  ReturnType<typeof createCustomerNewSchema>
>;

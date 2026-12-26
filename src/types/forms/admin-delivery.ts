import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createCourierFormSchema,
  createUnfinishedFormSchema,
} from "@/validations/admin/delivery-form-schemas";

export type DeliveryText = Messages["adminDelivery"];
export type DeliveryErrors = DeliveryText["errors"];
export type CourierFormValues = z.infer<
  ReturnType<typeof createCourierFormSchema>
>;
export type UnfinishedFormValues = z.infer<
  ReturnType<typeof createUnfinishedFormSchema>
>;

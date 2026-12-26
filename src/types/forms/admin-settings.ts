import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createDeliveryFormSchema,
  createStoreFormSchema,
} from "@/validations/admin/settings-form-schemas";

export type SettingsText = Messages["adminSettings"];
export type SettingsErrors = SettingsText["errors"];
export type StoreFormValues = z.infer<ReturnType<typeof createStoreFormSchema>>;
export type DeliveryFormValues = z.infer<
  ReturnType<typeof createDeliveryFormSchema>
>;

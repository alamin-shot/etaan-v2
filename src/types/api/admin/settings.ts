import type { z } from "zod";

import type {
  deliveryWriteSchema,
  invoiceSettingsSchema,
  settingsSchema,
  storeSchema,
  storeWriteSchema,
} from "@/validations/api/admin/settings-schemas";

export type StoreDetails = z.infer<typeof storeSchema>;
export type StoreWrite = z.infer<typeof storeWriteSchema>;
export type DeliveryWrite = z.infer<typeof deliveryWriteSchema>;
export type InvoiceSettings = z.infer<typeof invoiceSettingsSchema>;
export type AdminSettings = z.infer<typeof settingsSchema>;

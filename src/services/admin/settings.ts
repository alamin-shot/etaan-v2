import { adminRequest } from "@/lib/admin/http/admin-request";
import { settingsSchema } from "@/validations/api/admin/settings-schemas";
import type {
  DeliveryWrite,
  InvoiceSettings,
  StoreWrite,
} from "@/types/api/admin/settings";

// Settings services (BACKEND-ADMIN §3): /settings/* only.
export const saveStore = (body: StoreWrite) =>
  adminRequest(
    { method: "PATCH", url: "/settings/store", data: body },
    settingsSchema,
  );

export const saveInvoiceSettings = (body: InvoiceSettings) =>
  adminRequest(
    { method: "PATCH", url: "/settings/invoice", data: body },
    settingsSchema,
  );

export const saveDelivery = (body: DeliveryWrite) =>
  adminRequest(
    { method: "PATCH", url: "/settings/delivery", data: body },
    settingsSchema,
  );

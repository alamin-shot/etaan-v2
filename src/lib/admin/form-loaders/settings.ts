import type { SettingsErrors } from "@/types/forms/admin-settings";

const forms = () => import("@/validations/admin/settings-form-schemas");

export const loadStoreFormSchema = async (t: SettingsErrors) =>
  (await forms()).createStoreFormSchema(t);

export const loadDeliveryFormSchema = async (t: SettingsErrors) =>
  (await forms()).createDeliveryFormSchema(t);

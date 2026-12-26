import type { DeliveryErrors } from "@/types/forms/admin-delivery";

const forms = () => import("@/validations/admin/delivery-form-schemas");

export const loadCourierFormSchema = async (t: DeliveryErrors) =>
  (await forms()).createCourierFormSchema(t);

export const loadUnfinishedFormSchema = async (t: DeliveryErrors) =>
  (await forms()).createUnfinishedFormSchema(t);

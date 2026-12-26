import type { CustomerErrors } from "@/types/forms/admin-customer";

const forms = () => import("@/validations/admin/customer-form-schemas");

export const loadCustomerEditSchema = async (t: CustomerErrors) =>
  (await forms()).createCustomerEditSchema(t);

export const loadCustomerNewSchema = async (t: CustomerErrors) =>
  (await forms()).createCustomerNewSchema(t);

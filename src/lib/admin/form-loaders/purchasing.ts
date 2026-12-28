import type { PurchasingErrors } from "@/types/forms/admin-purchasing";

const forms = () => import("@/validations/admin/purchasing-form-schemas");

export const loadPurchaseFormSchema = async (t: PurchasingErrors) =>
  (await forms()).createPurchaseFormSchema(t);

export const loadCountFormSchema = async (t: PurchasingErrors) =>
  (await forms()).createCountFormSchema(t);

export const loadCostFormSchema = async (t: PurchasingErrors) =>
  (await forms()).createCostFormSchema(t);

export const loadSupplierFormSchema = async (t: PurchasingErrors) =>
  (await forms()).createSupplierFormSchema(t);

export const loadAdjustFormSchema = async (t: PurchasingErrors) =>
  (
    await import("@/validations/admin/stock-adjust-form-schema")
  ).createAdjustFormSchema(t);

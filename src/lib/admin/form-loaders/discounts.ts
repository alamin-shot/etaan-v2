import type { DiscountErrors } from "@/types/forms/admin-discount";

const forms = () => import("@/validations/admin/discount-form-schemas");

export const loadDiscountFormSchema = async (t: DiscountErrors) =>
  (await forms()).createDiscountFormSchema(t);

export const loadFlashSaleFormSchema = async (t: DiscountErrors) =>
  (
    await import("@/validations/admin/flash-sale-form-schema")
  ).createFlashSaleFormSchema(t);

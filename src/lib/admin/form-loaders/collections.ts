import type { ProductToolsText } from "@/types/forms/admin-product-tools";

export const loadCollectionFormSchema = async (
  t: ProductToolsText["collections"]["errors"],
) =>
  (
    await import("@/validations/admin/collection-form-schema")
  ).createCollectionFormSchema(t);

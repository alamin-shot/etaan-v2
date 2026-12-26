import type { ProductChangesText } from "@/types/admin/product-changes";

const forms = () => import("@/validations/admin/product-change-form-schemas");

export const loadProductChangeSchema = async (
  t: ProductChangesText["errors"],
) => (await forms()).createProductChangeSchema(t);

export const loadQuickEditSchema = async (
  t: ProductChangesText["quick"]["errors"],
) => (await forms()).createQuickEditSchema(t);

import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createCostFormSchema,
  createCountFormSchema,
  createPurchaseFormSchema,
  createSupplierFormSchema,
} from "@/validations/admin/purchasing-form-schemas";

export type PurchasingText = Messages["adminPurchasing"];
export type PurchasingErrors = PurchasingText["errors"];
export type PurchaseFormValues = z.infer<
  ReturnType<typeof createPurchaseFormSchema>
>;
export type CountFormValues = z.infer<ReturnType<typeof createCountFormSchema>>;
export type CostFormValues = z.infer<ReturnType<typeof createCostFormSchema>>;
export type SupplierFormValues = z.infer<
  ReturnType<typeof createSupplierFormSchema>
>;
/** One colour and size in a purchase or a count. */
export type SkuLine = PurchaseFormValues["lines"][number];

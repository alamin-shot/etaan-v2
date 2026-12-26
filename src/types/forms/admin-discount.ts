import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type {
  createDiscountFormSchema,
  createFlashSaleFormSchema,
} from "@/validations/admin/discount-form-schemas";

export type DiscountsText = Messages["adminDiscounts"];
export type DiscountErrors = DiscountsText["errors"];
export type DiscountFormValues = z.infer<
  ReturnType<typeof createDiscountFormSchema>
>;
export type FlashSaleFormValues = z.infer<
  ReturnType<typeof createFlashSaleFormSchema>
>;

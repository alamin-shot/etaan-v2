import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type { createDiscountFormSchema } from "@/validations/admin/discount-form-schemas";
import type { createFlashSaleFormSchema } from "@/validations/admin/flash-sale-form-schema";

export type DiscountsText = Messages["adminDiscounts"];
export type DiscountErrors = DiscountsText["errors"];
export type DiscountFormValues = z.infer<
  ReturnType<typeof createDiscountFormSchema>
>;
export type ScopeFormValues = NonNullable<DiscountFormValues["scope"]>;
export type BannerFormValues = NonNullable<DiscountFormValues["banner"]>;
export type FlashSaleFormValues = z.infer<
  ReturnType<typeof createFlashSaleFormSchema>
>;
/** The part of the form its product list works with. */
export type ScopeProductsForm = {
  scope: Pick<ScopeFormValues, "products">;
};

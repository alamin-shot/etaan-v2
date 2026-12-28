import type { z } from "zod";

import type {
  discountListSchema,
  discountQuerySchema,
  discountSchema,
  discountUpdateSchema,
  discountWriteSchema,
} from "@/validations/api/admin/discount-schemas";
import type { saleProductsSchema } from "@/validations/api/admin/promo-extra-schemas";
import type {
  flashSaleListSchema,
  flashSaleSchema,
  flashSaleUpdateSchema,
  flashSaleWriteSchema,
} from "@/validations/api/admin/flash-sale-schemas";

export type DiscountQuery = z.output<typeof discountQuerySchema>;
export type Discount = z.infer<typeof discountSchema>;
export type DiscountList = z.infer<typeof discountListSchema>;
export type DiscountWrite = z.infer<typeof discountWriteSchema>;
export type DiscountUpdate = z.infer<typeof discountUpdateSchema>;
export type FlashSale = z.infer<typeof flashSaleSchema>;
export type FlashSaleList = z.infer<typeof flashSaleListSchema>;
export type FlashSaleWrite = z.infer<typeof flashSaleWriteSchema>;
export type FlashSaleUpdate = z.infer<typeof flashSaleUpdateSchema>;
export type SaleProducts = z.infer<typeof saleProductsSchema>;

import type { z } from "zod";

import type {
  cartAddSchema,
  cartCountSchema,
  cartLineSchema,
  cartQtySchema,
  cartSchema,
  cartWarningSchema,
} from "@/validations/api/cart/cart-schemas";

export type Cart = z.infer<typeof cartSchema>;
export type CartLine = z.infer<typeof cartLineSchema>;
export type CartWarning = z.infer<typeof cartWarningSchema>;
export type CartAdd = z.infer<typeof cartAddSchema>;
export type CartQty = z.infer<typeof cartQtySchema>;
export type CartCount = z.infer<typeof cartCountSchema>;

/** One size button of the quick-add sheet (L5, D-138). */
export type ColourSize = { size: string; skuId: string; soldOut: boolean };

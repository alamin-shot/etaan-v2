import type { z } from "zod";

import type { createDiscountCodeSchema } from "@/validations/cart/discount-form-schema";

export type DiscountCodeValues = z.infer<
  ReturnType<typeof createDiscountCodeSchema>
>;

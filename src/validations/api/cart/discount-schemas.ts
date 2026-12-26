import { z } from "zod";

import { moneySchema } from "@/validations/api/common-schemas";

// A code in the bag, a checkout or an order (BACKEND-ADMIN §7). Missing until the backend sends it.
export const appliedDiscountSchema = z
  .object({ code: z.string(), amount: moneySchema })
  .nullish();

export const discountCodeSchema = z.object({
  code: z.string().trim().min(1).max(40),
});

// CODE_MIN_SPEND says from which amount the code works.
export const minSpendMetaSchema = z.object({ minSpend: moneySchema });

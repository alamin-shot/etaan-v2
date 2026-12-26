import { z } from "zod";
import { choiceIdSchema } from "@/validations/api/admin/choice-list-schemas";

import {
  REFUND_METHODS,
  RETURN_KINDS,
  RETURN_LIMITS,
} from "@/constants/admin/returns";
import { bdPhoneSchema } from "@/validations/api/auth/fields";
import { orderIdSchema } from "@/validations/api/orders/order-schemas";

const id = z.string().min(1).max(120);
const version = z.int().positive();
const text = z.string().trim().min(1).max(RETURN_LIMITS.text);

// POST /admin/returns: what comes back, why, and for an exchange what goes out.
export const returnCreateSchema = z
  .object({
    orderId: orderIdSchema,
    kind: z.enum(RETURN_KINDS),
    note: z.string().trim().max(RETURN_LIMITS.note),
    lines: z
      .array(
        z.object({
          lineId: id,
          qty: z.int().min(1).max(99),
          reason: choiceIdSchema,
          newSkuId: id.optional(),
        }),
      )
      .min(1)
      .max(50),
  })
  .refine(({ kind, lines }) =>
    lines.every((line) => (kind === "exchange") === Boolean(line.newSkuId)),
  );

export const returnReceiveSchema = z.object({
  lines: z.array(z.object({ lineId: id, restock: z.boolean() })).min(1),
  version,
});

export const returnCancelSchema = z.object({ reason: text, version });

// Whole Taka in poisha. A bKash or Nagad refund needs the number.
export const refundAskSchema = z
  .object({
    amount: z.int().positive().multipleOf(100),
    method: z.enum(REFUND_METHODS),
    number: bdPhoneSchema.nullable(),
    version,
  })
  .refine(({ method, number }) => method === "cash" || number !== null, {
    path: ["number"],
  });

export const refundDecisionSchema = z
  .object({
    approve: z.boolean(),
    reason: z.string().trim().max(RETURN_LIMITS.text),
    version,
  })
  .refine(({ approve, reason }) => approve || reason.length > 0, {
    path: ["reason"],
  });

export const refundPaidSchema = z.object({ reference: text, version });

export const returnExchangeSchema = z.object({ version });

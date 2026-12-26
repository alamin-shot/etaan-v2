import { z } from "zod";

import {
  ORDER_DESK_LIMITS as MAX,
  STAFF_DISCOUNT_KINDS,
} from "@/constants/admin/order-desk";
import type { OrderDeskErrors } from "@/types/forms/admin-order-desk";

// The items, discount and total of an order staff write or change. The total is the backend's; it is
// empty while a new one is on its way.
export const createOrderItemsSchema = (t: OrderDeskErrors) =>
  z
    .object({
      lines: z
        .array(
          z.object({
            skuId: z.string(),
            qty: z.number().int().min(1).max(MAX.perLine),
            name: z.string(),
            options: z.string(),
            image: z.string().nullable(),
          }),
        )
        .min(1, t.lines)
        .max(MAX.lines, t.tooMany),
      kind: z.enum(STAFF_DISCOUNT_KINDS),
      percent: z.string().trim(),
      amount: z.number().nullable(),
      reason: z.string().trim().max(MAX.reason, t.tooLong),
      total: z.number().nullable(),
    })
    .superRefine((value, ctx) => {
      const issue = (field: string, message: string) =>
        ctx.addIssue({ code: "custom", path: [field], message });
      const { kind, percent, amount, reason, total } = value;
      if (kind === "percent" && !/^([1-9]\d?|100)$/.test(percent))
        issue("percent", t.percent);
      if (kind === "amount" && !amount) issue("amount", t.amount);
      if (kind !== "none" && !reason) issue("reason", t.reason);
      if (total === null) issue("total", t.total);
    });

import { z } from "zod";
import { choiceIdSchema } from "@/validations/api/admin/choice-list-schemas";
import { ORDER_AMOUNTS, ORDER_SOURCES } from "@/constants/admin/order-desk";
import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import {
  DELIVERY_STATUSES,
  MONEY_STATUSES,
} from "@/constants/orders/order-status";
import { emptyIsUnset as optional } from "@/validations/api/admin/list-query";

// GET /admin/orders?q&status&payment&from&to&page (plan 22 §4.7): `q` = order number or phone;
// days are Bangladesh days, both included.
export const adminOrderQuerySchema = z.object({
  q: optional(z.string().trim().max(ORDER_TEXT_LIMITS.search)),
  status: optional(z.enum(DELIVERY_STATUSES)),
  payment: optional(z.enum(MONEY_STATUSES)),
  from: optional(z.iso.date()),
  to: optional(z.iso.date()),
  // Order desk (BACKEND-ADMIN §13): asked for only while that part is on.
  source: optional(z.enum(ORDER_SOURCES)),
  tag: optional(choiceIdSchema),
  amount: optional(z.enum(ORDER_AMOUNTS)),
  courier: optional(z.string().regex(/^[a-zA-Z0-9_-]{1,60}$/)),
  district: optional(z.string().regex(/^[a-z-]{1,40}$/)),
  call: optional(z.literal("due")),
  page: optional(z.coerce.number().int().min(1).max(10_000)).default(1),
});

// The filters today's backend knows.
export const basicOrderQuerySchema = adminOrderQuerySchema.pick({
  q: true,
  status: true,
  payment: true,
  from: true,
  to: true,
  page: true,
});

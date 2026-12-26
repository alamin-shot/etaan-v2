import { z } from "zod";

import {
  CUSTOMER_FILTERS,
  CUSTOMER_GROUPS,
  CUSTOMER_LIMITS,
  CUSTOMER_SORTS,
  DEFAULT_CUSTOMER_SORT,
} from "@/constants/admin/customers";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import {
  adminOrderRowSchema,
  orderNoteSchema,
} from "@/validations/api/admin/order-schemas";
import { personNameSchema } from "@/validations/api/account/profile-schemas";
import { bdPhoneSchema, emailSchema } from "@/validations/api/auth/fields";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

const count = z.int().nonnegative();

const tagSchema = z.string().trim().min(1).max(CUSTOMER_LIMITS.tag);

// GET /admin/customers (BACKEND-ADMIN §5).
export const customerQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(60)),
  status: emptyIsUnset(z.enum(CUSTOMER_FILTERS)),
  group: emptyIsUnset(z.enum(CUSTOMER_GROUPS)),
  tag: emptyIsUnset(tagSchema),
  sort: emptyIsUnset(z.enum(CUSTOMER_SORTS)).default(DEFAULT_CUSTOMER_SORT),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

// `id` is random, never the phone number: it stands in the address bar.
export const customerRowSchema = z.object({
  id: z.string().min(1).max(120),
  name: z.string(),
  phone: z.string(),
  orders: count,
  spent: moneySchema,
  refused: count,
  /** null: added by hand, no order yet. */
  lastOrderAt: isoDateTimeSchema.nullable(),
  blocked: z.boolean(),
  group: z.enum(CUSTOMER_GROUPS).nullish(),
  tags: z.array(z.string()).optional(),
});

export const customerListSchema = listOf(customerRowSchema);

export const customerSchema = customerRowSchema.extend({
  version: z.int().positive(),
  email: z.string().nullable(),
  firstOrderAt: isoDateTimeSchema.nullable(),
  blockedReason: z.string().nullable(),
  addresses: z.array(addressSchema),
  recentOrders: z.array(adminOrderRowSchema),
  notes: z.array(orderNoteSchema),
});

// By hand (BACKEND-ADMIN §18): the number stays what it is once a customer exists.
export const customerUpdateSchema = z.object({
  name: personNameSchema(),
  email: emailSchema.nullable(),
  tags: z.array(tagSchema).max(CUSTOMER_LIMITS.tags),
  version: z.int().positive(),
});
export const customerWriteSchema = customerUpdateSchema
  .omit({ version: true })
  .extend({ phone: bdPhoneSchema });

export const customerNoteSchema = z.object({
  text: z.string().trim().min(1).max(CUSTOMER_LIMITS.note),
});

export const customerBlockSchema = z
  .object({
    blocked: z.boolean(),
    reason: z.string().trim().max(CUSTOMER_LIMITS.reason),
    version: z.int().positive(),
  })
  .refine(({ blocked, reason }) => !blocked || reason.length > 0, {
    path: ["reason"],
  });

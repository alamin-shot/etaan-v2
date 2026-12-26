import { z } from "zod";

import {
  CALL_RESULTS,
  ORDER_DESK_LIMITS,
  ORDER_SOURCES,
} from "@/constants/admin/order-desk";
import { choiceIdSchema } from "@/validations/api/admin/choice-list-schemas";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

export const orderSourceSchema = z.enum(ORDER_SOURCES);
export const orderTagsSchema = z
  .array(choiceIdSchema)
  .max(ORDER_DESK_LIMITS.tags);
export const assigneeSchema = z.object({
  id: z.string().min(1).max(120),
  name: z.string(),
});

// One try to reach the customer; `callAt`: when to call again.
export const orderCallSchema = z.object({
  id: z.string().min(1),
  at: isoDateTimeSchema,
  author: z.string(),
  result: z.enum(CALL_RESULTS),
  callAt: isoDateTimeSchema.nullable(),
  note: z.string(),
});

// What the order desk adds to a row of the list (BACKEND-ADMIN §13); missing until it exists.
export const orderRowExtras = {
  source: orderSourceSchema.optional(),
  tags: orderTagsSchema.optional(),
  assignee: assigneeSchema.nullish(),
  /** Name of the courier and of the district. */
  courier: z.string().nullish(),
  district: z.string().optional(),
};

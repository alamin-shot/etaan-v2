import { z } from "zod";
import { CALL_RESULTS } from "@/constants/admin/order-desk";
import { bdPhoneSchema } from "@/validations/api/auth/fields";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";
import {
  assigneeSchema,
  orderTagsSchema,
} from "@/validations/api/admin/order-extra-schemas";
import { version, note } from "@/validations/api/admin/order-desk-schemas";

export const orderCallRequestSchema = z
  .object({
    result: z.enum(CALL_RESULTS),
    callAt: isoDateTimeSchema.nullable(),
    note,
  })
  .refine(({ result, callAt }) => (result === "later") === (callAt !== null), {
    path: ["callAt"],
  });

export const orderLabelsSchema = z.object({
  tags: orderTagsSchema,
  assigneeId: z.string().min(1).max(120).nullable(),
  version,
});

export const assigneeListSchema = z.object({ items: z.array(assigneeSchema) });

export const phoneLookupSchema = z.object({ phone: bdPhoneSchema });

import { z } from "zod";

import {
  CHECKOUT_STAFF_RESULTS,
  COURIER_LIMITS as MAX,
} from "@/constants/admin/delivery";
import { trackingLinkSchema } from "@/validations/api/admin/courier-schemas";
import type { DeliveryErrors } from "@/types/forms/admin-delivery";

export function createCourierFormSchema(t: DeliveryErrors) {
  const fee = z
    .number()
    .nullable()
    .refine((value): boolean => value !== null, t.fee);
  return z.object({
    name: z.string().trim().min(1, t.name).max(MAX.name, t.tooLong),
    phone: z.string().trim().max(MAX.phone, t.tooLong),
    trackingLink: z
      .string()
      .trim()
      .refine(
        (link) => link === "" || trackingLinkSchema.safeParse(link).success,
        t.link,
      ),
    inside: fee,
    outside: fee,
    active: z.boolean(),
  });
}

export const createUnfinishedFormSchema = (t: DeliveryErrors) =>
  z.object({
    result: z
      .enum([...CHECKOUT_STAFF_RESULTS, ""])
      .refine((value): boolean => value !== "", t.result),
  });

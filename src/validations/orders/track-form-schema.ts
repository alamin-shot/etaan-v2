import { z } from "zod";

import { toBdPhone } from "@/lib/auth/to-bd-phone";
import { orderNumberSchema } from "@/validations/api/orders/tracking-schemas";
import type { OrderMessages } from "@/types/components/features/orders";

// "Track your order" (L9): the phone is typed in local form and sent as +880….
export const createTrackFormSchema = (t: OrderMessages) =>
  z.object({
    orderNumber: orderNumberSchema(t.trackNumberInvalid),
    phone: z
      .string()
      .trim()
      .refine((value) => toBdPhone(value) !== null, t.trackPhoneInvalid),
  });

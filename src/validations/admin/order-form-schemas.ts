import { z } from "zod";

import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { COURIERS } from "@/constants/orders/order-status";
import { orderCourierSchema } from "@/validations/api/orders/order-schemas";
import type { AdminOrderText } from "@/types/components/pages/admin-order";

const line = (max: number, required: string, tooLong: string) =>
  z.string().trim().min(1, required).max(max, tooLong);

// "Ship order" (plan 22 §4.8): who carries it and the tracking number; the link may stay empty.
export const createShipFormSchema = (t: AdminOrderText["errors"]) =>
  z.object({
    courier: z
      .enum([...COURIERS, ""])
      .refine((value): boolean => value !== "", t.courierRequired),
    trackingNumber: line(
      ORDER_TEXT_LIMITS.tracking,
      t.trackingRequired,
      t.tooLong,
    ),
    url: z
      .string()
      .trim()
      .refine(
        (value) =>
          !value || orderCourierSchema.shape.url.safeParse(value).success,
        t.urlInvalid,
      ),
  });

export const createCancelFormSchema = (t: AdminOrderText["errors"]) =>
  z.object({
    reason: line(ORDER_TEXT_LIMITS.reason, t.reasonRequired, t.tooLong),
  });

export const createNoteFormSchema = (t: AdminOrderText["errors"]) =>
  z.object({ text: line(ORDER_TEXT_LIMITS.note, t.noteRequired, t.tooLong) });

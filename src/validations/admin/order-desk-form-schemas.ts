import { z } from "zod";

import {
  CALL_RESULTS,
  ORDER_DESK_LIMITS as MAX,
  STAFF_SOURCES,
} from "@/constants/admin/order-desk";
import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { fromMoment } from "@/lib/date/moment";
import type {
  OrderDeskErrors,
  OrderNewRules,
} from "@/types/forms/admin-order-desk";
import { momentSchema } from "@/validations/admin/moment-schema";
import { createOrderItemsSchema } from "@/validations/admin/order-items-form-schema";
import { createAddressFormSchema } from "@/validations/checkout/address-form-schema";

const chosen = (value: string): boolean => value !== "";

// A whole new order: the checkout's address, the items, and what only staff fill in.
export const createOrderNewSchema = ({ desk, checkout }: OrderNewRules) =>
  createAddressFormSchema(checkout)
    .and(createOrderItemsSchema(desk))
    .and(
      z.object({
        source: z.enum([...STAFF_SOURCES, ""]).refine(chosen, desk.source),
        staffNote: z.string().trim().max(MAX.note, desk.tooLong),
        confirmed: z.boolean(),
      }),
    );

export const createOrderCallSchema = (t: OrderDeskErrors) =>
  z
    .object({
      result: z.enum([...CALL_RESULTS, ""]).refine(chosen, t.result),
      callAt: momentSchema,
      note: z.string().trim().max(MAX.note, t.tooLong),
    })
    .superRefine(({ result, callAt }, ctx) => {
      if (result !== "later") return;
      const at = fromMoment(callAt);
      const message = !at
        ? t.callAt
        : Date.parse(at) <= Date.now()
          ? t.past
          : "";
      if (message)
        ctx.addIssue({ code: "custom", path: ["callAt", "day"], message });
    });

export const createOrderLabelsSchema = () =>
  z.object({
    tags: z.record(z.string(), z.boolean()),
    assigneeId: z.string(),
  });

// One courier, and a tracking number for every parcel.
export const createBulkShipSchema = (t: OrderDeskErrors) =>
  z.object({
    courier: z.string().refine(chosen, t.courier),
    parcels: z.array(
      z.object({
        id: z.string(),
        trackingNumber: z
          .string()
          .trim()
          .min(1, t.tracking)
          .max(ORDER_TEXT_LIMITS.tracking, t.tooLong),
      }),
    ),
  });

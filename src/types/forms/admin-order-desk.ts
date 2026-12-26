import type { z } from "zod";

import type { CheckoutMessages } from "@/types/forms/checkout";
import type { Messages } from "@/types/i18n/messages";
import type {
  createBulkShipSchema,
  createOrderCallSchema,
  createOrderLabelsSchema,
  createOrderNewSchema,
} from "@/validations/admin/order-desk-form-schemas";
import type { createOrderItemsSchema } from "@/validations/admin/order-items-form-schema";

export type OrderDeskText = Messages["adminOrderDesk"];
export type OrderDeskErrors = OrderDeskText["errors"];
export type OrderNewRules = {
  desk: OrderDeskErrors;
  checkout: CheckoutMessages;
};

export type OrderItemsValues = z.infer<
  ReturnType<typeof createOrderItemsSchema>
>;
export type OrderItemLine = OrderItemsValues["lines"][number];
export type OrderNewValues = z.infer<ReturnType<typeof createOrderNewSchema>>;
export type OrderCallValues = z.infer<ReturnType<typeof createOrderCallSchema>>;
export type OrderLabelsValues = z.infer<
  ReturnType<typeof createOrderLabelsSchema>
>;
export type BulkShipValues = z.infer<ReturnType<typeof createBulkShipSchema>>;

import type {
  DELIVERY_STATUSES,
  MONEY_STATUSES,
} from "@/constants/orders/order-status";

export type DeliveryStatus = (typeof DELIVERY_STATUSES)[number];
/** A status an order can move to. */
export type DeliveryStep = Exclude<DeliveryStatus, "placed">;
export type MoneyStatus = (typeof MONEY_STATUSES)[number];

/** The two tracks of one order. */
export type OrderStatus = { delivery: DeliveryStatus; money: MoneyStatus };

export type TransitionResult =
  { ok: true; status: OrderStatus } | { ok: false; code: "INVALID_TRANSITION" };

import type { Address, CheckoutSession } from "@/types/api/checkout";
import type { Money } from "@/types/api/catalog";
import type { Order, OrderCourier, OrderLine } from "@/types/api/orders";
import type { Messages } from "@/types/i18n/messages";
import type { DeliveryStatus } from "@/types/orders/status";

export type OrderMessages = Messages["orders"];

export type OrderLinesProps = { lines: OrderLine[]; t: OrderMessages };

/** `delivery` null = not known before the address. */
export type OrderTotalsProps = {
  pricing: CheckoutSession["pricing"];
  t: OrderMessages;
};

export type AddressBlockProps = { address: Address };

export type DeliveryTimeProps = {
  delivery: NonNullable<CheckoutSession["delivery"]>;
  t: OrderMessages;
};

export type OrderDetailsProps = { order: Order; t: OrderMessages };

export type OrderTimelineProps = {
  timeline: Order["timeline"];
  t: OrderMessages;
};

export type CourierInfoProps = { courier: OrderCourier; t: OrderMessages };

/** What is still to pay, in words. */
export type PaymentLineProps = {
  money: Order["status"]["money"];
  total: Money;
  t: OrderMessages;
};

export type OrderHelpProps = { t: OrderMessages };

export type OrderStatusBadgeProps = {
  status: DeliveryStatus;
  t: OrderMessages;
};

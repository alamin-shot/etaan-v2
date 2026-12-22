import type { Order } from "@/types/api/orders";
import type { OrderMessages } from "@/types/components/features/orders";
import type { AuthMessages } from "@/types/forms/auth";

export type OrderSuccessViewProps = { params: Promise<{ orderId: string }> };

export type OrderSuccessBodyProps = OrderSuccessViewProps & {
  t: OrderMessages;
};

export type OrderPlacedProps = { order: Order; t: OrderMessages };

/** `phone` as +880…: the order's own number, where the code goes. */
export type OrderSignInProps = {
  orderId: string;
  phone: string;
  t: AuthMessages;
};

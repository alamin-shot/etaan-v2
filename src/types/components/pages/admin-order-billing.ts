import type { OrderBilling, Payment } from "@/types/api/admin/billing";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { AdminMessages } from "@/types/forms/admin";
import type { BillingText } from "@/types/forms/admin-billing";

export type OrderBillingProps = {
  order: AdminOrder;
  billing: OrderBilling;
  /** May write a payment down. */
  canAdd: boolean;
  /** May correct one. */
  canReverse: boolean;
  admin: AdminMessages;
};

type PaymentActionProps = {
  orderId: string;
  version: number;
  t: BillingText;
  ui: AdminUiText;
};

export type AddPaymentProps = PaymentActionProps & {
  /** What the customer still pays, in poisha: the amount's first value. */
  open: number;
};

export type ReversePaymentProps = PaymentActionProps & { payment: Payment };

export type PaymentLinesProps = PaymentActionProps & {
  payments: Payment[];
  canReverse: boolean;
};

import { adminRequest } from "@/lib/admin/http/admin-request";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import { payoutSchema } from "@/validations/api/admin/payout-schemas";
import type {
  PaymentCreate,
  PaymentReverse,
  PayoutCreate,
  PayoutExplain,
} from "@/types/api/admin/billing";

// Billing services (BACKEND-ADMIN §14). `idempotencyKey`: money is never written down twice (§18.8).
export const addPayment = (
  orderId: string,
  data: PaymentCreate,
  idempotencyKey: string,
) =>
  adminRequest(
    {
      method: "POST",
      url: `/orders/${orderId}/payments`,
      data,
      idempotencyKey,
    },
    adminOrderSchema,
  );

export const reversePayment = (
  orderId: string,
  paymentId: string,
  data: PaymentReverse,
  idempotencyKey: string,
) =>
  adminRequest(
    {
      method: "POST",
      url: `/orders/${orderId}/payments/${paymentId}/reverse`,
      data,
      idempotencyKey,
    },
    adminOrderSchema,
  );

export const createPayout = (data: PayoutCreate, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/payouts", data, idempotencyKey },
    payoutSchema,
  );

export const explainPayout = (id: string, data: PayoutExplain) =>
  adminRequest(
    { method: "POST", url: `/payouts/${id}/explain`, data },
    payoutSchema,
  );

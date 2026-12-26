import type { z } from "zod";

import type {
  PAYMENT_WAYS,
  STAFF_PAYMENT_WAYS,
} from "@/constants/admin/billing";
import type {
  billingSummarySchema,
  invoiceListSchema,
  invoiceQuerySchema,
  paymentListSchema,
  paymentQuerySchema,
  paymentRowSchema,
} from "@/validations/api/admin/billing-list-schemas";
import type {
  payoutCreateSchema,
  payoutExplainSchema,
  payoutListSchema,
  payoutParcelSchema,
  payoutQuerySchema,
  payoutRowSchema,
  payoutSchema,
} from "@/validations/api/admin/payout-schemas";
import type {
  orderBillingSchema,
  paymentCreateSchema,
  paymentReverseSchema,
  paymentSchema,
} from "@/validations/api/admin/billing-schemas";

export type BillingSummary = z.infer<typeof billingSummarySchema>;
export type PaymentQuery = z.infer<typeof paymentQuerySchema>;
export type PaymentRow = z.infer<typeof paymentRowSchema>;
export type PaymentList = z.infer<typeof paymentListSchema>;
export type InvoiceQuery = z.infer<typeof invoiceQuerySchema>;
export type InvoiceList = z.infer<typeof invoiceListSchema>;
export type PayoutQuery = z.infer<typeof payoutQuerySchema>;
export type PayoutRow = z.infer<typeof payoutRowSchema>;
export type PayoutList = z.infer<typeof payoutListSchema>;
export type PayoutParcel = z.infer<typeof payoutParcelSchema>;
export type Payout = z.infer<typeof payoutSchema>;
export type PayoutCreate = z.infer<typeof payoutCreateSchema>;
export type PayoutExplain = z.infer<typeof payoutExplainSchema>;

export type PaymentWay = (typeof PAYMENT_WAYS)[number];
export type StaffPaymentWay = (typeof STAFF_PAYMENT_WAYS)[number];
export type Payment = z.infer<typeof paymentSchema>;
export type OrderBilling = z.infer<typeof orderBillingSchema>;
export type PaymentCreate = z.infer<typeof paymentCreateSchema>;
export type PaymentReverse = z.infer<typeof paymentReverseSchema>;

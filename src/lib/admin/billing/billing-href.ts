import { listSearch } from "@/lib/admin/list/list-search";
import type {
  InvoiceQuery,
  PaymentQuery,
  PayoutQuery,
} from "@/types/api/admin/billing";

export const paymentsHref = (query: Partial<PaymentQuery> = {}, page = 1) =>
  `/admin/billing/payments${listSearch(query, page)}` as const;

export const paymentExportHref = (query: Partial<PaymentQuery>) =>
  `/admin/billing/payments/export${listSearch(query)}` as const;

export const payoutsHref = (query: Partial<PayoutQuery> = {}, page = 1) =>
  `/admin/billing/payouts${listSearch(query, page)}` as const;

export const payoutHref = (id: string) =>
  `/admin/billing/payouts/${id}` as const;

export const payoutNewHref = (courier?: string) =>
  `/admin/billing/payouts/new${listSearch({ courier })}` as const;

export const invoicesHref = (query: Partial<InvoiceQuery> = {}, page = 1) =>
  `/admin/billing/invoices${listSearch(query, page)}` as const;

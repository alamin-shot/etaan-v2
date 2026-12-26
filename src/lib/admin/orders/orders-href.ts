import { listSearch } from "@/lib/admin/list/list-search";
import type { AdminOrderQuery } from "@/types/api/admin/orders";
import type { OrderPrint } from "@/types/components/pages/admin-order-print";

export const ordersHref = (query: Partial<AdminOrderQuery>, page = 1) =>
  `/admin/orders${listSearch(query, page)}` as const;

export const orderHref = (id: string) => `/admin/orders/${id}` as const;

// A new order, empty or started from an order, a customer or an unfinished checkout.
export const orderNewHref = (
  from: { copy?: string; customer?: string; checkout?: string } = {},
) => `/admin/orders/new${listSearch(from)}` as const;

export const orderExportHref = (query: Partial<AdminOrderQuery>) =>
  `/admin/orders/export${listSearch(query)}` as const;

// The packing slips, invoices or parcel labels of several orders in one print.
export const ordersPrintHref = (
  ids: readonly string[],
  kind: OrderPrint | "label",
) => `/admin/orders/${kind}s?ids=${encodeURIComponent(ids.join(","))}` as const;

export const orderPrintHref = (id: string, kind: OrderPrint) =>
  `/admin/orders/${id}/${kind}` as const;

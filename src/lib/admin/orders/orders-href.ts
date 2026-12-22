import { listSearch } from "@/lib/admin/list/list-search";
import type { AdminOrderQuery } from "@/types/api/admin/orders";
import type { OrderPrint } from "@/types/components/pages/admin-order-print";

export const ordersHref = (query: Partial<AdminOrderQuery>, page = 1) =>
  `/admin/orders${listSearch(query, page)}` as const;

export const orderHref = (id: string) => `/admin/orders/${id}` as const;

export const orderPrintHref = (id: string, kind: OrderPrint) =>
  `/admin/orders/${id}/${kind}` as const;

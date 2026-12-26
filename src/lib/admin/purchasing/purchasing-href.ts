import { listSearch } from "@/lib/admin/list/list-search";
import type {
  PurchaseQuery,
  StockHistoryQuery,
  SupplierQuery,
} from "@/types/api/admin/purchasing";

export const purchasesHref = (query: Partial<PurchaseQuery> = {}, page = 1) =>
  `/admin/purchases${listSearch(query, page)}` as const;

export const purchaseHref = (id: string) => `/admin/purchases/${id}` as const;

export const purchaseNewHref = (supplier?: string) =>
  `/admin/purchases/new${listSearch({ supplier })}` as const;

export const suppliersHref = (query: Partial<SupplierQuery> = {}, page = 1) =>
  `/admin/suppliers${listSearch(query, page)}` as const;

export const supplierHref = (id: string) => `/admin/suppliers/${id}` as const;

export const stockHistoryHref = (
  query: Partial<StockHistoryQuery> = {},
  page = 1,
) => `/admin/stock/history${listSearch(query, page)}` as const;

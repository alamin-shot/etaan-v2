import { listSearch } from "@/lib/admin/list/list-search";
import type { DiscountQuery } from "@/types/api/admin/discounts";

export const discountsHref = (query: Partial<DiscountQuery>, page = 1) =>
  `/admin/discounts${listSearch(query, page)}` as const;

export const discountHref = (id: string) => `/admin/discounts/${id}` as const;

export const flashSalesHref = (page = 1) =>
  `/admin/discounts/flash-sales${listSearch({}, page)}` as const;

export const flashSaleHref = (id: string) =>
  `/admin/discounts/flash-sales/${id}` as const;

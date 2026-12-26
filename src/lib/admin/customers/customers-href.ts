import { DEFAULT_CUSTOMER_SORT } from "@/constants/admin/customers";
import { listSearch } from "@/lib/admin/list/list-search";
import type { CustomerQuery } from "@/types/api/admin/customers";

export const customersHref = (query: Partial<CustomerQuery>, page = 1) =>
  `/admin/customers${listSearch(
    query.sort === DEFAULT_CUSTOMER_SORT
      ? { ...query, sort: undefined }
      : query,
    page,
  )}` as const;

export const customerExportHref = (query: Partial<CustomerQuery>) =>
  `/admin/customers/export${listSearch(query)}` as const;

export const customerHref = (id: string) => `/admin/customers/${id}` as const;

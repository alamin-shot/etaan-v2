import { DEFAULT_STOCK_TAB } from "@/constants/admin/products";
import { listSearch } from "@/lib/admin/list/list-search";
import type { StockQuery } from "@/types/api/admin/products";

export const stockHref = (query: Partial<StockQuery>, page = 1) =>
  `/admin/stock${listSearch(
    query.stock === DEFAULT_STOCK_TAB ? { ...query, stock: undefined } : query,
    page,
  )}` as const;

// What the products list is asked for: "all" is no stock filter.
export const stockRequest = ({ stock, ...rest }: StockQuery) => ({
  ...rest,
  ...(stock === "all" ? {} : { stock }),
});

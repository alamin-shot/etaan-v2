import { listSearch } from "@/lib/admin/list/list-search";
import type { ParcelQuery, UnfinishedQuery } from "@/types/api/admin/delivery";

export const parcelsHref = (query: Partial<ParcelQuery> = {}, page = 1) =>
  `/admin/delivery/parcels${listSearch(query, page)}` as const;

export const unfinishedHref = (
  query: Partial<UnfinishedQuery> = {},
  page = 1,
) => `/admin/orders/unfinished${listSearch(query, page)}` as const;

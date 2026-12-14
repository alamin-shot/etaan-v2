import type { ProductListQuery } from "@/types/api/catalog";
import type { RailQuery } from "@/types/components/shared/content-sections";
import type { Locale } from "@/types/i18n/locale";

// A content rail's query (category, sort, size) as a full listing query with no filters.
export function railQuery(query: RailQuery, locale: Locale): ProductListQuery {
  return {
    locale,
    ...(query.category ? { category: query.category } : {}),
    sort: query.sort,
    page: 1,
    pageSize: query.pageSize,
    productType: [],
    colour: [],
    size: [],
    season: [],
    fit: [],
  };
}

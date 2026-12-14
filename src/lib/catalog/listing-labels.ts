import { productCardLabels } from "./product-card-labels";
import type { ListingLabels } from "@/types/components/shared/listing";
import type { Messages } from "@/types/i18n/messages";

// Listing words from the catalog and common messages, built once per page on the server.
export function listingLabels(
  t: Messages["catalog"],
  common: Messages["common"],
): ListingLabels {
  return {
    filter: t.filter,
    apply: t.apply,
    clearAll: t.clearAll,
    close: common.close,
    sort: t.sort,
    sorts: {
      relevance: t.sortRelevance,
      newest: t.sortNewest,
      best_selling: t.sortBestSelling,
      price_asc: t.sortPriceAsc,
      price_desc: t.sortPriceDesc,
      name_asc: t.sortNameAsc,
    },
    facets: {
      productType: t.facetProductType,
      colour: t.facetColour,
      size: t.facetSize,
      season: t.facetSeason,
      fit: t.facetFit,
      price: t.facetPrice,
      availability: t.facetAvailability,
    },
    inStockOnly: t.inStockOnly,
    priceMin: t.priceMin,
    priceMax: t.priceMax,
    gridView: t.gridView,
    views: {
      large: t.viewLarge,
      default: t.viewDefault,
      compact: t.viewCompact,
    },
    loadMore: t.loadMore,
    loading: common.loading,
    showing: t.showing,
    loadFailed: t.loadFailed,
    card: productCardLabels(t),
  };
}

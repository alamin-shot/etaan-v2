import { cardItem } from "@/lib/analytics/to-items";
import type { AnalyticsEvent } from "@/types/analytics/events";
import type { ProductCard } from "@/types/api/catalog";

const MOST_ITEMS = 24;

// A listing or the search results. Never what was searched for: it can hold anything.
export const listingViewed = (
  name: string,
  products: readonly ProductCard[],
): AnalyticsEvent => ({
  name: "view_item_list",
  params: {
    item_list_name: name,
    items: products.slice(0, MOST_ITEMS).map(cardItem),
  },
});

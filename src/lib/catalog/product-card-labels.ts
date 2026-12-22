import type { Messages } from "@/types/i18n/messages";
import type { ProductCardLabels } from "@/types/components/shared/product-card";

// Card words from the catalog messages, built once per page.
export function productCardLabels(t: Messages["catalog"]): ProductCardLabels {
  return {
    badges: {
      new: t.badgeNew,
      sale: t.badgeSale,
      flash_sale: t.badgeFlashSale,
      best_seller: t.badgeBestSeller,
      sold_out: t.badgeSoldOut,
    },
    price: { current: t.priceNow, original: t.priceWas },
    quickAdd: t.quickAdd,
  };
}

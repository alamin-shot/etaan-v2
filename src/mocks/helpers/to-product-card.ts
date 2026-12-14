import { BEST_SELLER_IDS, NEW_IDS } from "@/mocks/helpers/collection-sets";
import { colourOf, option } from "@/mocks/helpers/option-label";
import { productImage } from "@/mocks/helpers/product-image";
import { productStock } from "@/mocks/helpers/stock";
import type { ProductCard } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";
import type { MockPricedProduct } from "@/types/mocks/catalog";

const money = (amount: number) => ({ amount, currency: "BDT" as const });

export function badgesOf(product: MockPricedProduct) {
  const badges: ProductCard["badges"] = [];
  if (product.flashSaleId) badges.push("flash_sale");
  else if (product.currentCompareAt) badges.push("sale");
  if (NEW_IDS.has(product.id)) badges.push("new");
  if (BEST_SELLER_IDS.has(product.id)) badges.push("best_seller");
  return badges;
}

// Mock record → ProductCard (API-CONTRACTS, D-137), in one language.
export function toProductCard(
  product: MockPricedProduct,
  locale: Locale,
): ProductCard {
  const [first = ""] = product.colours;
  return {
    id: product.id,
    slug: product.slug,
    name: product.name[locale],
    image: productImage(product, first, "front", locale),
    hoverImage: productImage(product, first, "back", locale),
    price: money(product.currentPrice),
    ...(product.currentCompareAt && {
      compareAtPrice: money(product.currentCompareAt),
    }),
    badges: badgesOf(product),
    colours: product.colours.map((code) => colourOf(code, locale)),
    availability: productStock(product),
    ...(product.fit && { fitLabel: option("fit", product.fit, locale).label }),
  };
}

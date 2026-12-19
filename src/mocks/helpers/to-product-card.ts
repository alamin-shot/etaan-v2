import { colourOf, option } from "@/mocks/helpers/option-label";
import { productImage } from "@/mocks/helpers/product-image";
import { coverImages } from "@/mocks/helpers/product-photos";
import { productStock } from "@/mocks/helpers/stock";
import type { ProductCard } from "@/types/api/catalog";
import type { MockCatalog, MockPricedProduct } from "@/types/mocks/catalog";

const money = (amount: number) => ({ amount, currency: "BDT" as const });

export function badgesOf(product: MockPricedProduct, catalog: MockCatalog) {
  const badges: ProductCard["badges"] = [];
  if (product.flashSaleId) badges.push("flash_sale");
  else if (product.currentCompareAt) badges.push("sale");
  if (catalog.newIds.has(product.id)) badges.push("new");
  if (catalog.bestSellerIds.has(product.id)) badges.push("best_seller");
  return badges;
}

// Mock record → ProductCard (API-CONTRACTS, D-137), in one language.
export function toProductCard(
  product: MockPricedProduct,
  catalog: MockCatalog,
): ProductCard {
  const [first = ""] = product.colours;
  const cover = coverImages(product);
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    // Published products always have a main photo (D-264); the seed photo is only a fallback.
    image: cover.main ?? productImage(product, first, "front"),
    ...(cover.hover && { hoverImage: cover.hover }),
    price: money(product.currentPrice),
    ...(product.currentCompareAt && {
      compareAtPrice: money(product.currentCompareAt),
    }),
    badges: badgesOf(product, catalog),
    colours: product.colours.map((code) => colourOf(code)),
    availability: productStock(product),
    ...(product.fit && { fitLabel: option("fit", product.fit).label }),
  };
}

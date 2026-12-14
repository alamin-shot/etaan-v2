import {
  SAMPLE_CARE,
  SAMPLE_DESCRIPTION,
  SAMPLE_DETAILS,
} from "@/mocks/data/catalog/product-copy";
import { breadcrumbsOf, findCategory } from "@/mocks/helpers/find-category";
import { colourOf, option } from "@/mocks/helpers/option-label";
import { productImage } from "@/mocks/helpers/product-image";
import { sizeGuideIdOf } from "@/mocks/helpers/size-guide-id";
import { badgesOf } from "@/mocks/helpers/to-product-card";
import type { ProductDetail } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";
import type { MockPricedProduct } from "@/types/mocks/catalog";

// Mock record → ProductDetail (no prices or stock: those come from /availability, D-068).
export function toProductDetail(
  product: MockPricedProduct,
  locale: Locale,
): ProductDetail {
  const [primary = ""] = product.categories;
  const category = findCategory(primary);
  return {
    id: product.id,
    slug: product.slug,
    name: product.name[locale],
    description: SAMPLE_DESCRIPTION[locale],
    details: SAMPLE_DETAILS.map((line) => line[locale]),
    care: SAMPLE_CARE.map((line) => line[locale]),
    productType: option("productType", product.productType, locale),
    ...(product.fit && { fit: option("fit", product.fit, locale) }),
    ...(product.season && { season: option("season", product.season, locale) }),
    ...(product.audience !== "juniors" && {
      modelInfo: {
        sizeWorn: product.sizes[1] ?? "",
        heightCm: product.audience === "men" ? 183 : 170,
      },
    }),
    colours: product.colours.map((code) => ({
      ...colourOf(code, locale),
      images: [
        productImage(product, code, "front", locale),
        productImage(product, code, "back", locale),
      ],
    })),
    sizes: product.sizes.map((size) => ({ code: size, label: size })),
    skus: product.colours.flatMap((colour) =>
      product.sizes.map((size) => ({
        id: `${product.id}-${colour}-${size}`,
        colour,
        size,
      })),
    ),
    badges: badgesOf(product),
    sizeGuideId: sizeGuideIdOf(product),
    categoryPaths: product.categories.map((id) => id.split("/")),
    breadcrumbs: category ? breadcrumbsOf(category, locale) : [],
  };
}

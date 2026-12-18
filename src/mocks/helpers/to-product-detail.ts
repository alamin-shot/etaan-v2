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
import { skuId } from "@/mocks/helpers/sku-id";
import type { MockCatalog, MockPricedProduct } from "@/types/mocks/catalog";

// Mock record → ProductDetail (no prices or stock: those come from /availability, D-068).
export function toProductDetail(
  product: MockPricedProduct,
  catalog: MockCatalog,
): ProductDetail {
  const [primary = ""] = product.categories;
  const category = findCategory(catalog.categories, primary);
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: SAMPLE_DESCRIPTION,
    details: SAMPLE_DETAILS.map((line) => line),
    care: SAMPLE_CARE.map((line) => line),
    productType: option("productType", product.productType),
    ...(product.fit && { fit: option("fit", product.fit) }),
    ...(product.season && { season: option("season", product.season) }),
    ...(product.audience !== "juniors" && {
      modelInfo: {
        sizeWorn: product.sizes[1] ?? "",
        heightCm: product.audience === "men" ? 183 : 170,
      },
    }),
    colours: product.colours.map((code) => ({
      ...colourOf(code),
      images: [
        productImage(product, code, "front"),
        productImage(product, code, "back"),
      ],
    })),
    sizes: product.sizes.map((size) => ({ code: size, label: size })),
    skus: product.colours.flatMap((colour) =>
      product.sizes.map((size) => ({
        id: skuId(product.id, colour, size),
        colour,
        size,
      })),
    ),
    badges: badgesOf(product, catalog),
    sizeGuideId: sizeGuideIdOf(product),
    categoryPaths: product.categories.map((id) => id.split("/")),
    breadcrumbs: category ? breadcrumbsOf(catalog.categories, category) : [],
  };
}

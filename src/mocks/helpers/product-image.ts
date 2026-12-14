import { IMAGE_SIDE_LABEL } from "@/mocks/data/catalog/product-copy";
import { colourOf } from "@/mocks/helpers/option-label";
import type { Locale } from "@/types/i18n/locale";
import type { MockProduct } from "@/types/mocks/catalog";

// Generated placeholder photos in public/mock/products (scripts/generate-mock-images.mjs), 4:5.
export function productImage(
  product: MockProduct,
  colour: string,
  side: "front" | "back",
  locale: Locale,
) {
  const colourName = colourOf(colour, locale).name;
  return {
    src: `/mock/products/${product.productType}-${colour}-${side}.webp`,
    alt: `${product.name[locale]}, ${colourName}, ${IMAGE_SIDE_LABEL[side][locale]}`,
    width: 1200,
    height: 1500,
  };
}

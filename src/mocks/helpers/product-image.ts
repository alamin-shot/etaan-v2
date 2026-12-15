import { IMAGE_SIDE_LABEL } from "@/mocks/data/catalog/product-copy";
import { colourOf } from "@/mocks/helpers/option-label";
import type { MockProduct } from "@/types/mocks/catalog";

// Generated placeholder photos in public/mock/products (scripts/generate-mock-images.mjs), 4:5.
export function productImage(
  product: MockProduct,
  colour: string,
  side: "front" | "back",
) {
  const colourName = colourOf(colour).name;
  return {
    src: `/mock/products/${product.productType}-${colour}-${side}.webp`,
    alt: `${product.name}, ${colourName}, ${IMAGE_SIDE_LABEL[side]}`,
    width: 1200,
    height: 1500,
  };
}

import type { MockProduct } from "@/types/mocks/catalog";

const BOTTOM_TYPES = ["trousers", "jeans"];

// Adult size sets already say tops or bottoms; kids and baby sizes are shared, so the type decides.
export function sizeGuideIdOf({ sizeSet, productType }: MockProduct) {
  if (sizeSet !== "kids" && sizeSet !== "baby") return sizeSet;
  return `${sizeSet}-${BOTTOM_TYPES.includes(productType) ? "bottoms" : "tops"}`;
}

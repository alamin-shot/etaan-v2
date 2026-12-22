import type { Availability } from "@/types/api/catalog";
import type { ColourSize } from "@/types/api/cart";

// Sizes of one colour from the availability list (SKU id = productId-colour-size).
export function colourSizes(
  availability: Availability,
  productId: string,
  colour: string,
): ColourSize[] {
  const prefix = `${productId}-${colour}-`;
  return availability
    .filter((sku) => sku.skuId.startsWith(prefix))
    .map((sku) => ({
      size: sku.skuId.slice(prefix.length),
      skuId: sku.skuId,
      soldOut: sku.stock.status === "out",
    }));
}

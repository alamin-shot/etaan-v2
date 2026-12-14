import type { Availability, ProductDetail } from "@/types/api/catalog";
import type { VariantState } from "@/types/hooks/product";
import type { VariantSelection } from "@/types/params/product";

const isSoldOut = (items: Availability) =>
  items.length > 0 && items.every((item) => item.stock.status === "out");

// Price and stock for a colour/size choice (D-033, D-068). Pure: used for the server HTML and in the
// browser. Without stock data nothing is marked sold out.
export function variantState(
  skus: ProductDetail["skus"],
  availability: Availability,
  { colour, size }: VariantSelection,
): VariantState {
  const byId = new Map(availability.map((item) => [item.skuId, item]));
  const stockOf = (colourCode: string, sizeCode?: string) =>
    skus
      .filter(
        (sku) =>
          sku.colour === colourCode &&
          (sizeCode === undefined || sku.size === sizeCode),
      )
      .flatMap((sku) => byId.get(sku.id) ?? []);
  const ofColour = stockOf(colour);
  const chosen = size ? stockOf(colour, size)[0] : undefined;
  const buyable = ofColour.find((item) => item.stock.status !== "out");
  return {
    priced: chosen ?? buyable ?? ofColour[0],
    stock: chosen?.stock,
    isColourSoldOut: (code) => isSoldOut(stockOf(code)),
    isSizeSoldOut: (code) => isSoldOut(stockOf(colour, code)),
  };
}

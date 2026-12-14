import type { SkuAvailability } from "@/types/api/catalog";
import type { VariantSelection } from "@/types/params/product";

export type VariantParamsApi = {
  selection: VariantSelection;
  selectColour: (colour: string) => void;
  selectSize: (size: string) => void;
};

export type VariantState = {
  /** The chosen SKU, or (no size yet) one SKU of this colour for its price. */
  priced?: SkuAvailability;
  /** Stock of the chosen SKU; undefined until a size is chosen. */
  stock?: SkuAvailability["stock"];
  isColourSoldOut: (colour: string) => boolean;
  isSizeSoldOut: (size: string) => boolean;
};

export type ProductDetailApi = VariantParamsApi & VariantState;

export type ProductDrawerApi = {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
};

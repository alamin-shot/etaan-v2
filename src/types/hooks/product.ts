import type { SkuAvailability } from "@/types/api/catalog";
import type { VariantSelection } from "@/types/params/product";

export type VariantParamsApi = {
  selection: VariantSelection;
  /** The choice in the address right now; `selection` follows it a moment later. */
  latest: () => VariantSelection;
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

export type ProductDetailApi = VariantParamsApi &
  VariantState & {
    /** The SKU chosen at this moment, for a press right after choosing the size. */
    skuNow: () => string | undefined;
  };

export type ProductDrawerApi = {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
};

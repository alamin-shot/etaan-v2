import type { VariantState } from "@/types/hooks/product";

// The SKU to put in the bag: known only once a size with stock data is chosen (L5).
export const chosenSku = ({ stock, priced }: VariantState) =>
  stock ? priced?.skuId : undefined;

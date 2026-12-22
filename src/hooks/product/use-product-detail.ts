"use client";

import { useVariantParams } from "./use-variant-params";
import { chosenSku } from "@/lib/catalog/chosen-sku";
import { variantState } from "@/lib/catalog/variant-state";
import type { PurchaseData } from "@/types/components/pages/product";
import type { ProductDetailApi } from "@/types/hooks/product";
import type { VariantSelection } from "@/types/params/product";

// Product page super hook: the URL choice plus its price and stock.
export function useProductDetail(data: PurchaseData): ProductDetailApi {
  const params = useVariantParams(data);
  const stateOf = (selection: VariantSelection) =>
    variantState(data.skus, data.availability, selection);
  return {
    ...params,
    ...stateOf(params.selection),
    skuNow: () => chosenSku(stateOf(params.latest())),
  };
}

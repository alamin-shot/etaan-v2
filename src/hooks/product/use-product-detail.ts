"use client";

import { useVariantParams } from "./use-variant-params";
import { variantState } from "@/lib/catalog/variant-state";
import type { PurchaseData } from "@/types/components/pages/product";
import type { ProductDetailApi } from "@/types/hooks/product";

// Product page super hook: the URL choice plus its price and stock. Adding to the bag joins in M6.
export function useProductDetail(data: PurchaseData): ProductDetailApi {
  const params = useVariantParams(data);
  return {
    ...params,
    ...variantState(data.skus, data.availability, params.selection),
  };
}

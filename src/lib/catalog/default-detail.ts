import { variantState } from "@/lib/catalog/variant-state";
import { parseVariant } from "@/lib/params/product/parse-variant";
import type { PurchaseData } from "@/types/components/pages/product";
import type { ProductDetailApi } from "@/types/hooks/product";

const ignore = () => undefined;

// The buy box before the URL is known: first colour, no size, choices not wired yet.
export function defaultDetail(data: PurchaseData): ProductDetailApi {
  const selection = parseVariant(new URLSearchParams(), data);
  return {
    selection,
    latest: () => selection,
    skuNow: ignore,
    selectColour: ignore,
    selectSize: ignore,
    ...variantState(data.skus, data.availability, selection),
  };
}

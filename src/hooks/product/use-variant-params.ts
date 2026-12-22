"use client";

import { useSearchParams } from "next/navigation";

import { parseVariant } from "@/lib/params/product/parse-variant";
import { variantSearch } from "@/lib/params/product/variant-search";
import type { VariantParamsApi } from "@/types/hooks/product";
import type { VariantOptions, VariantSelection } from "@/types/params/product";

// The chosen colour and size live in the URL (§13.1), so gallery and buy box share them without a
// store. history.replaceState: the page is static, the server has nothing new to render. A new
// colour clears the size (reference §17.7). React shows a new address a moment later, so a press in
// between reads `latest()` (D-302).
export function useVariantParams(options: VariantOptions): VariantParamsApi {
  const search = useSearchParams();
  const selection = parseVariant(new URLSearchParams(search), options);
  const latest = () =>
    parseVariant(new URLSearchParams(location.search), options);
  const write = (next: VariantSelection) =>
    history.replaceState(null, "", variantSearch(location.search, next));
  return {
    selection,
    latest,
    selectColour: (colour) => write({ colour }),
    selectSize: (size) => write({ colour: latest().colour, size }),
  };
}

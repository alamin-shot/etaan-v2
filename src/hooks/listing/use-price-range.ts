"use client";

import { useState } from "react";

import { PRICE_DEBOUNCE_MS } from "@/constants/catalog/listing-grid";
import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import type { PriceRangeApi } from "@/types/hooks/listing";
import type { ListingParams } from "@/types/params/listing";

// Price slider: the thumbs move at once (local value), the URL changes when they stop (debounced,
// §13.4). The full range means "no price filter". Bounds are whole taka.
export function usePriceRange(
  bounds: [number, number],
  params: ListingParams,
  update: (changes: Partial<ListingParams>) => void,
): PriceRangeApi {
  const [min, max] = bounds;
  const [value, setValue] = useState<[number, number]>([
    Math.max(min, params.priceMin ?? min),
    Math.min(max, params.priceMax ?? max),
  ]);
  const apply = useDebouncedCallback(([low, high]: [number, number]) => {
    update({
      priceMin: low > min ? low : undefined,
      priceMax: high < max ? high : undefined,
    });
  }, PRICE_DEBOUNCE_MS);
  return {
    value,
    onChange: (next) => {
      setValue(next);
      apply(next);
    },
  };
}

"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import { paramsFromSearch } from "@/lib/params/listing/params-from-search";
import type { ListingUrlState } from "@/types/hooks/listing";
import type { ProductSort } from "@/types/params/listing";

// The listing view state from the browser URL, for rendering (pressed buttons, values).
export function useListingParams(defaultSort: ProductSort): ListingUrlState {
  const searchParams = useSearchParams();
  return useMemo(
    () => paramsFromSearch(searchParams.toString(), defaultSort),
    [searchParams, defaultSort],
  );
}

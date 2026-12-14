"use client";

import { useState } from "react";

import { useListingNavigation } from "./use-listing-navigation";
import { LISTING_FACET_KEYS } from "@/constants/catalog/listing";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { FiltersApi } from "@/types/hooks/listing";
import type { ProductSort } from "@/types/params/listing";

// Filter drawer super hook (D-136, D-169): a value click applies at once (reference §17.1), page
// back to 1. `openFacet` is the drill-in panel (visual micro-state, §10.5).
export function useFilters(defaultSort: ProductSort): FiltersApi {
  const navigation = useListingNavigation(defaultSort);
  const [openFacet, setOpenFacet] = useState<string | null>(null);
  const drawer = useDisclosure();
  const { params, update } = navigation;
  const activeCount =
    LISTING_FACET_KEYS.reduce((sum, key) => sum + params[key].length, 0) +
    (params.priceMin !== undefined || params.priceMax !== undefined ? 1 : 0) +
    (params.inStock ? 1 : 0);
  return {
    ...navigation,
    drawer,
    openFacet,
    setOpenFacet,
    activeCount,
    toggle: (key, code) =>
      update({
        [key]: params[key].includes(code)
          ? params[key].filter((value) => value !== code)
          : [...params[key], code],
      }),
    setSort: (sort) => update({ sort }),
    setInStock: (inStock) => update({ inStock }),
  };
}

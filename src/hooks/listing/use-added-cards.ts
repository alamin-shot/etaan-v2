"use client";

import { useListingStore } from "@/hooks/store/use-listing-store";
import { selectAdded } from "@/store/listing/listing-selectors";

// Cards added by Load more, shown after the server-rendered ones.
export function useAddedCards() {
  return useListingStore(selectAdded);
}

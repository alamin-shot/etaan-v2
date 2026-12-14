import { createContext } from "react";

import type { createListingStore } from "@/store/listing/create-listing-store";

// Carries only the store instance (§10.2), never state values.
export const ListingStoreContext = createContext<ReturnType<
  typeof createListingStore
> | null>(null);

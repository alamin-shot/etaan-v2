import type { ReactNode } from "react";

import type { ListingInit } from "@/types/store/listing";

export type ListingStoreProviderProps = {
  init: ListingInit;
  children: ReactNode;
};

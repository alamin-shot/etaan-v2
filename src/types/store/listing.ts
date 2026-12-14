import type { ProductCard } from "@/types/api/catalog";

// `listing` store (docs/STATE.md, D-217): pages added by Load more on top of the server-rendered
// ones. Per request and per listing view (factory + provider, §10.7); no user data.
export type ListingStatus = "idle" | "loading" | "error";

export type ListingState = {
  /** Cards rendered by the server (pages 1..lastPage at load). */
  initialCount: number;
  /** Cards added in the browser by Load more. */
  added: ProductCard[];
  lastPage: number;
  totalPages: number;
  total: number;
  status: ListingStatus;
};

export type ListingActions = {
  startLoading: () => void;
  appendPage: (cards: ProductCard[], page: number) => void;
  fail: () => void;
};

export type ListingStore = ListingState & ListingActions;

export type ListingInit = Pick<
  ListingState,
  "initialCount" | "lastPage" | "totalPages" | "total"
>;

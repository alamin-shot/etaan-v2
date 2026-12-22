import type { ReactNode } from "react";

// unsure = the connection was lost while placing; the server is asked before trying again.
export type PlaceStatus = "idle" | "placing" | "unsure" | "placed";

// `checkout` store (STATE.md, L8): only the state of "Place order" and its idempotency key, for
// one checkout id. Never the address, phone or amounts (D-075).
export type CheckoutState = {
  checkoutId: string | null;
  status: PlaceStatus;
  key: string | null;
};

export type CheckoutActions = {
  /** Starts a try and returns its key: the same one until a try has clearly failed. Null while
   * a try is running or the order exists, so a double tap does nothing. */
  beginPlacing: (checkoutId: string) => string | null;
  /** The order exists. */
  setPlaced: () => void;
  /** Not known whether the order exists: keep the key. */
  setUnsure: () => void;
  /** Clearly not placed: the next try gets a new key unless `keepKey`. */
  setIdle: (keepKey?: boolean) => void;
};

export type CheckoutStore = CheckoutState & CheckoutActions;

export type CheckoutStoreProviderProps = { children: ReactNode };

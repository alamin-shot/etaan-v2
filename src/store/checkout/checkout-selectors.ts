import type { CheckoutStore } from "@/types/store/checkout";

// The state of "Place order" for this checkout; another checkout's state does not count.
export const selectPlaceStatus =
  (checkoutId: string) => (state: CheckoutStore) =>
    state.checkoutId === checkoutId ? state.status : "idle";

export const selectCheckoutActions = (state: CheckoutStore) => ({
  beginPlacing: state.beginPlacing,
  setPlaced: state.setPlaced,
  setUnsure: state.setUnsure,
  setIdle: state.setIdle,
});

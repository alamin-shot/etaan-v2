import type { CartStore } from "@/types/store/cart";

export const selectCart = (state: CartStore) => state.cart;
export const selectCartCount = (state: CartStore) => state.count;
export const selectDrawerOpen = (state: CartStore) => state.drawerOpen;
export const selectOpenQuickAdd = (state: CartStore) => state.openQuickAdd;
export const selectQuickAdd = (state: CartStore) => state.quickAdd;
export const selectPendingLineIds = (state: CartStore) => state.pendingLineIds;

export const selectCartActions = (state: CartStore) => ({
  setCart: state.setCart,
  setCount: state.setCount,
  resetCart: state.resetCart,
  openDrawer: state.openDrawer,
  closeDrawer: state.closeDrawer,
  setPending: state.setPending,
  openQuickAdd: state.openQuickAdd,
  closeQuickAdd: state.closeQuickAdd,
});

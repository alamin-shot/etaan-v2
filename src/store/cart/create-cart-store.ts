import { createStore } from "zustand/vanilla";

import type { CartStore } from "@/types/store/cart";

const countOf = (store: Pick<CartStore, "cart">) =>
  store.cart?.lines.reduce((sum, line) => sum + line.qty, 0) ?? 0;

// Per-request factory (§10.7): one store per browser mount; it holds user data, so never a
// module-level singleton. Empty on the server: the bag loads in the browser (D-280).
export function createCartStore() {
  return createStore<CartStore>()((set) => ({
    cart: null,
    count: null,
    drawerOpen: false,
    pendingLineIds: [],
    quickAdd: null,
    setCart: (cart) => set({ cart, count: countOf({ cart }) }),
    setCount: (count) => set({ count }),
    resetCart: () => set({ cart: null, count: null, pendingLineIds: [] }),
    openDrawer: () => set({ drawerOpen: true }),
    closeDrawer: () => set({ drawerOpen: false }),
    openQuickAdd: (quickAdd) => set({ quickAdd }),
    closeQuickAdd: () => set({ quickAdd: null }),
    setPending: (lineId, pending) =>
      set((state) => ({
        pendingLineIds: pending
          ? [...state.pendingLineIds, lineId]
          : state.pendingLineIds.filter((id) => id !== lineId),
      })),
  }));
}

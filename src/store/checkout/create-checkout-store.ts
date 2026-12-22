import { createStore } from "zustand/vanilla";

import type { CheckoutStore } from "@/types/store/checkout";

// Per-request factory (§10.7): one store per browser mount of the checkout layout.
export function createCheckoutStore() {
  return createStore<CheckoutStore>()((set, get) => ({
    checkoutId: null,
    status: "idle",
    key: null,
    beginPlacing: (checkoutId) => {
      const now = get();
      const same = now.checkoutId === checkoutId;
      const busy = now.status === "placing" || now.status === "placed";
      if (same && busy) return null;
      const kept = same ? now.key : null;
      const key = kept ?? crypto.randomUUID();
      set({ checkoutId, key, status: "placing" });
      return key;
    },
    setPlaced: () => set({ status: "placed" }),
    setUnsure: () => set({ status: "unsure" }),
    setIdle: (keepKey = false) =>
      set({ status: "idle", ...(keepKey ? {} : { key: null }) }),
  }));
}

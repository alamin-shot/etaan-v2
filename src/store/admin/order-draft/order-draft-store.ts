import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  ORDER_DRAFT_KEY,
  ORDER_DRAFT_VERSION,
} from "@/constants/admin/order-desk";
import type { OrderDraftStore } from "@/types/store/order-draft";

// The unsaved new order (plan 25 J): this browser tab only. Module-level is safe: the server never
// writes to it and the page renders the same without it (read after mount).
export const orderDraftStore = create<OrderDraftStore>()(
  persist(
    (set) => ({
      draft: null,
      keep: (draft) => set({ draft }),
      forget: () => set({ draft: null }),
    }),
    {
      name: ORDER_DRAFT_KEY,
      version: ORDER_DRAFT_VERSION,
      // A draft of an older shape is dropped.
      migrate: () => ({ draft: null }),
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ draft }) => ({ draft }),
      skipHydration: true,
    },
  ),
);

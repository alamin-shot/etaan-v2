import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  ORDER_VIEWS_KEY,
  ORDER_VIEWS_VERSION,
} from "@/constants/admin/order-desk";
import type { OrderViewsStore } from "@/types/store/order-views";

// Saved views of the orders list: this browser only, filters without any customer's name or number.
// Module-level is safe: the server never writes to it and renders none (read after mount).
export const orderViewsStore = create<OrderViewsStore>()(
  persist(
    (set) => ({
      views: [],
      save: (view) =>
        set(({ views }) => ({
          views: [...views.filter(({ name }) => name !== view.name), view],
        })),
      remove: (name) =>
        set(({ views }) => ({ views: views.filter((v) => v.name !== name) })),
    }),
    {
      name: ORDER_VIEWS_KEY,
      version: ORDER_VIEWS_VERSION,
      migrate: () => ({ views: [] }),
      storage: createJSONStorage(() => localStorage),
      partialize: ({ views }) => ({ views }),
      skipHydration: true,
    },
  ),
);

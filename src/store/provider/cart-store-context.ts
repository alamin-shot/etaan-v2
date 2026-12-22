import { createContext } from "react";

import type { createCartStore } from "@/store/cart/create-cart-store";

// Carries only the store instance (§10.2), never state values.
export const CartStoreContext = createContext<ReturnType<
  typeof createCartStore
> | null>(null);

import { createContext } from "react";

import type { createCheckoutStore } from "@/store/checkout/create-checkout-store";

// Carries only the store instance (§10.2), never state values.
export const CheckoutStoreContext = createContext<ReturnType<
  typeof createCheckoutStore
> | null>(null);

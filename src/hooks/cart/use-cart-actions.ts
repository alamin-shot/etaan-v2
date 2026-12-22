"use client";

import { useShallow } from "zustand/react/shallow";

import { useCartStore } from "@/hooks/store/use-cart-store";
import { selectCartActions } from "@/store/cart/cart-selectors";

// The cart store's actions (one stable object per render).
export const useCartActions = () => useCartStore(useShallow(selectCartActions));

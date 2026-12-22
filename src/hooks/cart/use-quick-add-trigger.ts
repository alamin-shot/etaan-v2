"use client";

import { useCartStore } from "@/hooks/store/use-cart-store";
import { selectOpenQuickAdd } from "@/store/cart/cart-selectors";

// The card "+" only needs the action that opens the size sheet.
export const useQuickAddTrigger = () => useCartStore(selectOpenQuickAdd);

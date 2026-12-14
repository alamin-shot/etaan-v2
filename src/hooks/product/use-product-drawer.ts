"use client";

import { useEffect } from "react";

import { useUiStore } from "@/hooks/store/use-ui-store";
import {
  selectProductDrawer,
  selectSetProductDrawer,
} from "@/store/ui/ui-selectors";
import type { ProductDrawerApi } from "@/types/hooks/product";
import type { ProductDrawerId } from "@/types/store/ui";

// One product info panel (D-140). Several buttons may open the same one; leaving the page closes it.
export function useProductDrawer(id: ProductDrawerId): ProductDrawerApi {
  const open = useUiStore(selectProductDrawer) === id;
  const setDrawer = useUiStore(selectSetProductDrawer);
  useEffect(() => () => setDrawer(null), [setDrawer]);
  return {
    open,
    onOpen: () => setDrawer(id),
    onClose: () => setDrawer(null),
  };
}

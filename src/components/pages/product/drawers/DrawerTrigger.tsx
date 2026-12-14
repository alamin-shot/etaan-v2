"use client";

import { useProductDrawer } from "@/hooks/product/use-product-drawer";
import type { DrawerTriggerProps } from "@/types/components/pages/product";

// Any button that opens one of the product info panels.
export function DrawerTrigger({
  drawer,
  children,
  className,
}: DrawerTriggerProps) {
  const { onOpen } = useProductDrawer(drawer);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onOpen}
      className={className}
    >
      {children}
    </button>
  );
}

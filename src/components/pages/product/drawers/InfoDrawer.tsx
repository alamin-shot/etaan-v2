"use client";

import { Drawer } from "@/components/ui/drawer";
import { useProductDrawer } from "@/hooks/product/use-product-drawer";
import type { InfoDrawerProps } from "@/types/components/pages/product";

// Side panel on desktop, bottom sheet on phones (D-140, D-206). The content is server-rendered and
// already in the HTML. `wide` = about 55% of the page (size guide, like the reference).
export function InfoDrawer({
  drawer,
  title,
  closeLabel,
  wide,
  children,
}: InfoDrawerProps) {
  const { open, onClose } = useProductDrawer(drawer);
  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={title}
      closeLabel={closeLabel}
      className={wide ? "md:max-w-[max(44rem,55vw)]" : "md:max-w-[40rem]"}
    >
      {children}
    </Drawer>
  );
}

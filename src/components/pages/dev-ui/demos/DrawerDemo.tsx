"use client";

import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { DrawerDemoProps } from "@/types/components/pages/dev-ui";

export function DrawerDemo({ side, long, copy }: DrawerDemoProps) {
  const { open, onOpen, onClose } = useDisclosure();
  return (
    <>
      <Button variant="outline" onClick={onOpen}>
        {copy.openDrawer} ({side}
        {long ? ", long" : ""})
      </Button>
      <Drawer
        open={open}
        onClose={onClose}
        side={side}
        title={copy.openBasket}
        closeLabel={copy.close}
        footer={<Button fullWidth>{copy.checkout}</Button>}
      >
        {Array.from({ length: long ? 30 : 1 }, (_, i) => (
          <p key={i} className="py-2 text-sm">
            {copy.drawerText}
          </p>
        ))}
      </Drawer>
    </>
  );
}

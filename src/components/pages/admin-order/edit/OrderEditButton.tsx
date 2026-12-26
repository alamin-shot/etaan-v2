"use client";

import dynamic from "next/dynamic";

import { Button } from "@/components/ui/button";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { OrderEditProps } from "@/types/components/pages/admin-order-desk";

const OrderEditDrawer = dynamic(
  () => import("./OrderEditDrawer").then((module) => module.OrderEditDrawer),
  { ssr: false },
);

// "Change items"; the form loads when it opens.
export function OrderEditButton(props: OrderEditProps) {
  const { open, onOpen, onClose } = useDisclosure();
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        className="self-start"
        onClick={onOpen}
      >
        {props.t.items.edit}
      </Button>
      {open ? <OrderEditDrawer {...props} open onClose={onClose} /> : null}
    </>
  );
}

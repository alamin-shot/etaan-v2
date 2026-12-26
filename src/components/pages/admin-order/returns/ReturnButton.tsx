"use client";

import dynamic from "next/dynamic";

import { Button } from "@/components/ui/button";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { ReturnFormProps } from "@/types/components/pages/admin-order-returns";

const ReturnDrawer = dynamic(
  () => import("./ReturnDrawer").then((module) => module.ReturnDrawer),
  { ssr: false },
);

// "Open a return"; the form loads when it opens.
export function ReturnButton(props: ReturnFormProps) {
  const { open, onOpen, onClose } = useDisclosure();
  return (
    <>
      <Button size="sm" variant="outline" onClick={onOpen}>
        {props.t.order.open}
      </Button>
      {open ? <ReturnDrawer {...props} open onClose={onClose} /> : null}
    </>
  );
}

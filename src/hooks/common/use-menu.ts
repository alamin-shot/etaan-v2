"use client";

import { useRef } from "react";

import { useDisclosure } from "@/hooks/common/use-disclosure";
import { useMenuKeys } from "@/hooks/common/use-menu-keys";
import type { KeyPress } from "@/types/hooks/menu";

// Menu button pattern: Enter/Space/ArrowDown opens and focuses the first item; arrows, Home/End
// move; Tab or choosing closes. Esc and outside clicks are handled by the popover hook.
export function useMenu() {
  const disclosure = useDisclosure();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { open, onOpen, onClose } = disclosure;
  const keys = useMenuKeys(open, onClose);

  const onTriggerKeyDown = (event: KeyPress) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      onOpen();
    }
  };

  const closeAndReturn = () => {
    onClose();
    triggerRef.current?.focus();
  };

  return {
    ...disclosure,
    ...keys,
    triggerRef,
    onTriggerKeyDown,
    closeAndReturn,
  };
}

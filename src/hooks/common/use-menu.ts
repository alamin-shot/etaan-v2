"use client";

import { useEffect, useRef } from "react";

import { useDisclosure } from "@/hooks/common/use-disclosure";
import { moveFocus } from "@/lib/a11y/move-focus";

const ITEM = '[role="menuitem"]';

// Menu button pattern: Enter/Space/ArrowDown opens and focuses the first item; arrows, Home/End
// move; Tab or choosing closes. Esc and outside clicks are handled by the popover hook.
export function useMenu() {
  const disclosure = useDisclosure();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { open, onOpen, onClose } = disclosure;

  useEffect(() => {
    if (open && menuRef.current) moveFocus(menuRef.current, ITEM, "Home");
  }, [open]);

  const onTriggerKeyDown = (event: {
    key: string;
    preventDefault: () => void;
  }) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      onOpen();
    }
  };

  const onMenuKeyDown = (event: {
    key: string;
    preventDefault: () => void;
  }) => {
    if (event.key === "Tab") return onClose();
    if (menuRef.current && moveFocus(menuRef.current, ITEM, event.key))
      event.preventDefault();
  };

  const closeAndReturn = () => {
    onClose();
    triggerRef.current?.focus();
  };

  return {
    ...disclosure,
    triggerRef,
    menuRef,
    onTriggerKeyDown,
    onMenuKeyDown,
    closeAndReturn,
  };
}

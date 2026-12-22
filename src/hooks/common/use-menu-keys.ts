"use client";

import { useEffect, useRef } from "react";

import { moveFocus } from "@/lib/a11y/move-focus";
import type { KeyPress } from "@/types/hooks/menu";

const ITEM = '[role="menuitem"]';

// Keys inside an open menu: the first item gets the focus; arrows and Home/End move; Tab closes.
export function useMenuKeys(open: boolean, onClose: () => void) {
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open && menuRef.current) moveFocus(menuRef.current, ITEM, "Home");
  }, [open]);
  const onMenuKeyDown = (event: KeyPress) => {
    if (event.key === "Tab") return onClose();
    if (menuRef.current && moveFocus(menuRef.current, ITEM, event.key))
      event.preventDefault();
  };
  return { menuRef, onMenuKeyDown };
}

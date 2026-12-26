"use client";

import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import { isTyping, moveRow, pressShortcut } from "@/lib/admin/press-shortcut";
import {
  selectSetPaletteOpen,
  selectShortcuts,
} from "@/store/admin/ui/admin-ui-selectors";

// N, /, J, K and ? anywhere in the console while nobody is typing (plan 26 D). Can be switched off
// (WCAG 2.1.4).
export function useShortcuts() {
  const { on, open, setOn, setOpen } = useAdminUiStore(
    useShallow(selectShortcuts),
  );
  const openSearch = useAdminUiStore(selectSetPaletteOpen);
  useEffect(() => {
    if (!on) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.repeat || isTyping(event.target)) return;
      const key = event.key.toLowerCase();
      if (!["n", "/", "j", "k", "?"].includes(key)) return;
      if (key === "?") setOpen(true);
      else if (pressShortcut(key)) event.preventDefault();
      else if (key === "/") {
        event.preventDefault();
        openSearch(true);
      } else if (key !== "n") moveRow(key === "j" ? 1 : -1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [on, setOpen, openSearch]);
  return { on, open, setOn, close: () => setOpen(false) };
}

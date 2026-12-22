"use client";

import { useCallback, useRef, useState } from "react";

import { useMenuKeys } from "@/hooks/common/use-menu-keys";
import type { RowMenuState } from "@/types/hooks/menu";

// One menu shared by all rows of a table (D-277): it opens next to the button that was pressed, so
// a long list carries plain buttons instead of a menu per row.
export function useRowMenu<T>(): RowMenuState<T> {
  const [row, setRow] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const keys = useMenuKeys(open, close);
  return {
    ...keys,
    row,
    open,
    anchorRef,
    close,
    toggle: (next, button) => {
      const same = open && anchorRef.current === button;
      anchorRef.current = button;
      setRow(next);
      setOpen(!same);
    },
    closeAndReturn: () => {
      close();
      anchorRef.current?.focus();
    },
  };
}

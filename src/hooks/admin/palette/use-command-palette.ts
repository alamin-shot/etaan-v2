"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { usePaletteShortcut } from "@/hooks/admin/palette/use-palette-shortcut";
import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import {
  selectPaletteOpen,
  selectSetPaletteOpen,
} from "@/store/admin/ui/admin-ui-selectors";
import type { AdminNavItem } from "@/types/admin/nav";
import type { AdminMessages } from "@/types/forms/admin";

// The ⌘K palette (plan 16 §7, D-250 Q4: admin pages only): open state in the admin ui store,
// the query and the highlighted row, arrow keys / Enter / Esc (WAI-ARIA combobox pattern).
export function useCommandPalette(
  items: readonly AdminNavItem[],
  t: AdminMessages,
) {
  const open = useAdminUiStore(selectPaletteOpen);
  const setPaletteOpen = useAdminUiStore(selectSetPaletteOpen);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  // The dialog focuses its first button; a combobox palette starts in the search field.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  const show = useCallback(() => setPaletteOpen(true), [setPaletteOpen]);
  usePaletteShortcut(show);
  const needle = query.trim().toLowerCase();
  const results = items.filter((item) =>
    t.nav[item.id].toLowerCase().includes(needle),
  );
  const close = () => {
    setPaletteOpen(false);
    setQuery("");
    setActive(0);
  };
  const pick = (item: AdminNavItem) => {
    close();
    router.push(item.href);
  };
  return {
    open,
    inputRef,
    show,
    close,
    query,
    results,
    activeIndex: Math.min(active, Math.max(results.length - 1, 0)),
    listId,
    optionId: (index: number) => `${listId}-${index}`,
    pick,
    onQuery: (value: string) => {
      setQuery(value);
      setActive(0);
    },
    onKeyDown: (event: { key: string; preventDefault: () => void }) => {
      const last = results.length - 1;
      if (event.key === "ArrowDown")
        setActive((index) => (index >= last ? 0 : index + 1));
      else if (event.key === "ArrowUp")
        setActive((index) => (index <= 0 ? last : index - 1));
      else if (event.key === "Enter") {
        const item = results[Math.min(active, last)];
        if (item) pick(item);
      } else return;
      event.preventDefault();
    },
  };
}

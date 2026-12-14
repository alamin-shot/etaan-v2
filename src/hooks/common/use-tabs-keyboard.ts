"use client";

import { useRef } from "react";

import { moveFocus } from "@/lib/a11y/move-focus";

const TAB = '[role="tab"]';
const KEYS: Record<string, string> = {
  ArrowRight: "ArrowDown",
  ArrowLeft: "ArrowUp",
  Home: "Home",
  End: "End",
};

// Horizontal arrow keys move focus between tabs and select the focused one (automatic activation).
export function useTabsKeyboard(onChange: (id: string) => void) {
  const listRef = useRef<HTMLDivElement>(null);

  const onKeyDown = (event: { key: string; preventDefault: () => void }) => {
    const list = listRef.current;
    const mapped = KEYS[event.key];
    if (!list || !mapped || !moveFocus(list, TAB, mapped)) return;
    event.preventDefault();
    const focused = document.activeElement;
    if (focused instanceof HTMLElement && focused.dataset.id)
      onChange(focused.dataset.id);
  };

  return { listRef, onKeyDown };
}

"use client";

import { useState } from "react";

import { parseTaka, takaText } from "@/lib/money/taka-input";
import type { MoneyInputState } from "@/types/hooks/admin-list";

// A whole-Taka text box over a poisha value: keystrokes that are not digits are ignored; a new
// value from outside (form reset) replaces the text.
export function useMoneyInput(
  value: number | null,
  onChange: (poisha: number | null) => void,
): MoneyInputState {
  const [text, setText] = useState(() => takaText(value));
  const [shown, setShown] = useState(value);
  if (shown !== value) {
    setShown(value);
    if (parseTaka(text) !== value) setText(takaText(value));
  }
  return {
    text,
    onChange: (event) => {
      const next = parseTaka(event.target.value);
      if (next === undefined) return;
      setText(event.target.value.replaceAll(",", ""));
      setShown(next);
      onChange(next);
    },
    onBlur: () => setText(takaText(value)),
  };
}

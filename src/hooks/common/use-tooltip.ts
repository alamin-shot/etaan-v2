"use client";

import { useId, useState } from "react";

// Hover/focus visibility for a tooltip (visual micro-state, §10.5); Esc hides it (WCAG 1.4.13).
export function useTooltip() {
  const id = useId();
  const [open, setOpen] = useState(false);

  const wrapperProps = {
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false),
    onKeyDown: (event: { key: string }) => {
      if (event.key === "Escape") setOpen(false);
    },
  };

  return { id, open, wrapperProps };
}

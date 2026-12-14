"use client";

import { useEffect } from "react";

// While the menu is open, following any link inside it closes the menu. A click listener, not
// usePathname: routing hooks in the layout would force client rendering on dynamic routes.
export function useCloseOnLinkClick(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("dialog[open] a[href]")) {
        close();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open, close]);
}

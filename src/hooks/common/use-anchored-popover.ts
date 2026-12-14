"use client";

import { useEffect, useRef } from "react";

import { closeFloating } from "@/lib/dom/close-floating";
import { placeFloating } from "@/lib/dom/place-floating";
import { supportsPopover } from "@/lib/dom/supports-popover";
import type { AnchoredPopoverOptions } from "@/types/hooks/overlay";

// Shows a floating element next to its anchor (D-191, D-199). Native `popover="manual"` puts it in the
// top layer; older browsers fall back to a fixed element. Esc and outside clicks close it in both cases.
export function useAnchoredPopover({
  open,
  onClose,
  anchorRef,
  placement = "bottom-start",
  matchWidth = false,
}: AnchoredPopoverOptions) {
  const floatingRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const opens = useRef({ count: 0 });

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const floating = floatingRef.current;
    const anchor = anchorRef.current;
    if (!floating || !anchor || !open) return;

    const state = opens.current;
    const run = ++state.count;
    const native = supportsPopover();
    // Without the API the attribute does nothing useful, so the element is shown by data-open only.
    if (!native) floating.removeAttribute("popover");
    floating.removeAttribute("data-closing");
    floating.setAttribute("data-open", "");
    if (native && !floating.matches(":popover-open")) floating.showPopover();
    const place = () => placeFloating(anchor, floating, placement, matchWidth);
    place();

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !floating.contains(target) &&
        !anchor.contains(target)
      ) {
        onCloseRef.current();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onCloseRef.current();
      anchor.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      void closeFloating(floating, native, () => state.count !== run);
    };
  }, [open, anchorRef, placement, matchWidth]);

  return floatingRef;
}

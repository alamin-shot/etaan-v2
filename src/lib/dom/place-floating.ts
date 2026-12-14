import type { PopoverPlacement } from "@/types/hooks/overlay";

const GAP = 4;
const EDGE = 8;

// Positions a fixed element next to its anchor through CSS variables (read by Tailwind classes),
// flipping above/below when there is no room and keeping it inside the viewport.
export function placeFloating(
  anchor: HTMLElement,
  floating: HTMLElement,
  placement: PopoverPlacement,
  matchWidth: boolean,
) {
  const a = anchor.getBoundingClientRect();
  if (matchWidth) floating.style.setProperty("--pop-min-w", `${a.width}px`);
  const width = floating.offsetWidth;
  const height = floating.offsetHeight;

  const wantsTop = placement.startsWith("top");
  const roomBelow = window.innerHeight - a.bottom - GAP >= height;
  const roomAbove = a.top - GAP >= height;
  const top = wantsTop ? roomAbove || !roomBelow : !roomBelow && roomAbove;

  const rawX = placement.endsWith("end") ? a.right - width : a.left;
  const x = Math.min(Math.max(EDGE, rawX), window.innerWidth - width - EDGE);
  const y = top ? a.top - height - GAP : a.bottom + GAP;

  // The side it really opens on (after flipping) sets the direction of the open/close motion.
  floating.setAttribute("data-side", top ? "top" : "bottom");
  floating.style.setProperty("--pop-x", `${Math.round(x)}px`);
  floating.style.setProperty("--pop-y", `${Math.round(y)}px`);
}

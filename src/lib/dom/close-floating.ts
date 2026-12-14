import { waitForAnimations } from "@/lib/dom/wait-for-animations";

// Animated close for popovers (D-206): play the closing transition, then hide. `isStale` stops the
// hide when the popover was opened again meanwhile.
export async function closeFloating(
  floating: HTMLElement,
  native: boolean,
  isStale: () => boolean,
) {
  floating.setAttribute("data-closing", "");
  await waitForAnimations(floating);
  if (isStale()) return;
  if (native && floating.matches(":popover-open")) floating.hidePopover();
  floating.removeAttribute("data-open");
  floating.removeAttribute("data-closing");
}

import type { DrawerSide } from "@/types/components/ui/overlay";

const SHEET_QUERY = "(width < 48rem)";
const CLOSE_RATIO = 0.3; // dragged past 30% of the height
const FLICK_SPEED = 0.5; // px per ms, a fast downward flick
const SLOP = 4; // px before a touch counts as a drag

// Swipe-to-close for the bottom sheet (D-207). Touch events (not pointer events) so the drag can
// stop the page/content from scrolling. Starts from the top area ([data-sheet-handle]) or from the
// content ([data-sheet-body]) only when it is scrolled to the top. Returns a cleanup function.
export function attachSheetDrag(
  dialog: HTMLElement,
  side: DrawerSide,
  close: () => void,
) {
  let start: { y: number; fromBody: boolean } | null = null;
  let dragging = false;
  let dy = 0;
  let prev = { y: 0, t: 0 };
  let last = { y: 0, t: 0 };
  const body = () => dialog.querySelector<HTMLElement>("[data-sheet-body]");
  const isSheet = () =>
    side === "bottom" || (side === "auto" && matchMedia(SHEET_QUERY).matches);
  const setY = (y: number) => dialog.style.setProperty("--drag-y", `${y}px`);

  const onStart = (event: TouchEvent) => {
    const touch = event.touches[0];
    if (!isSheet() || event.touches.length !== 1 || !touch) return;
    const target = event.target instanceof Node ? event.target : null;
    const fromBody = Boolean(target && body()?.contains(target));
    if (fromBody && (body()?.scrollTop ?? 0) > 0) return;
    start = { y: touch.clientY, fromBody };
    prev = last = { y: touch.clientY, t: performance.now() };
    dy = 0;
  };

  const onMove = (event: TouchEvent) => {
    const touch = event.touches[0];
    if (!start || !touch) return;
    const delta = touch.clientY - start.y;
    if (!dragging) {
      if (start.fromBody && delta < 0) return void (start = null); // scrolling up: let it scroll
      if (Math.abs(delta) < SLOP) return;
      dragging = true;
      dialog.setAttribute("data-dragging", "");
    }
    if (event.cancelable) event.preventDefault();
    dy = Math.max(0, delta);
    setY(dy);
    prev = last;
    last = { y: touch.clientY, t: performance.now() };
  };

  const onEnd = () => {
    const wasDragging = dragging;
    start = null;
    dragging = false;
    dialog.removeAttribute("data-dragging");
    if (!wasDragging) return;
    const speed = (last.y - prev.y) / Math.max(1, last.t - prev.t);
    if (dy > dialog.offsetHeight * CLOSE_RATIO || speed > FLICK_SPEED) close();
    else setY(0); // springs back (instant with reduced motion)
  };

  const onClosed = () => dialog.style.removeProperty("--drag-y");

  dialog.addEventListener("touchstart", onStart, { passive: true });
  dialog.addEventListener("touchmove", onMove, { passive: false });
  dialog.addEventListener("touchend", onEnd);
  dialog.addEventListener("touchcancel", onEnd);
  dialog.addEventListener("close", onClosed);
  return () => {
    dialog.removeEventListener("touchstart", onStart);
    dialog.removeEventListener("touchmove", onMove);
    dialog.removeEventListener("touchend", onEnd);
    dialog.removeEventListener("touchcancel", onEnd);
    dialog.removeEventListener("close", onClosed);
  };
}

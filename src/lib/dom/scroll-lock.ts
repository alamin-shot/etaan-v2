// Counts open overlays so nested dialogs keep the page locked until the last one closes.
// The page is padded by the scrollbar's width (0 with overlay scrollbars on phones), so nothing shifts,
// while drawers and backdrops still reach the screen edge (D-206).
let locks = 0;

export function lockScroll() {
  locks += 1;
  if (locks > 1) return;
  const root = document.documentElement;
  const scrollbar = window.innerWidth - root.clientWidth;
  root.style.setProperty("--scrollbar-w", `${scrollbar}px`);
  root.setAttribute("data-scroll-locked", "");
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  const root = document.documentElement;
  root.removeAttribute("data-scroll-locked");
  root.style.removeProperty("--scrollbar-w");
}

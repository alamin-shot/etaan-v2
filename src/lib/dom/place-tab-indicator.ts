// Moves the sliding underline under the current tab (D-206) through CSS variables, and scrolls a
// partly hidden tab into view inside the row. The first placement happens without animation.
export function placeTabIndicator(indicator: HTMLElement) {
  const list = indicator.parentElement;
  const tab = list?.querySelector<HTMLElement>(
    '[aria-selected="true"], [aria-current="page"]',
  );
  if (!list || !tab) return;
  indicator.style.setProperty("--tab-x", `${tab.offsetLeft}px`);
  indicator.style.setProperty("--tab-w", `${tab.offsetWidth}px`);
  if (!list.hasAttribute("data-indicator")) {
    indicator.getBoundingClientRect(); // commit the start position before transitions turn on
    list.setAttribute("data-indicator", "");
    return;
  }
  const left = tab.offsetLeft - list.scrollLeft;
  if (left < 0 || left + tab.offsetWidth > list.clientWidth) {
    list.scrollTo({ left: tab.offsetLeft - 16, behavior: "smooth" });
  }
}

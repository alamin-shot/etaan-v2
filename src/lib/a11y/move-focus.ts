// Arrow-key focus movement inside menus and listboxes (roving focus without extra state).
export function moveFocus(
  container: HTMLElement,
  selector: string,
  key: string,
) {
  const items = Array.from(
    container.querySelectorAll<HTMLElement>(selector),
  ).filter((item) => item.getAttribute("aria-disabled") !== "true");
  if (items.length === 0) return false;
  const current = items.findIndex((item) => item === document.activeElement);
  const last = items.length - 1;
  const next: Record<string, number> = {
    ArrowDown: current < last ? current + 1 : 0,
    ArrowUp: current > 0 ? current - 1 : last,
    Home: 0,
    End: last,
  };
  const index = next[key];
  if (index === undefined) return false;
  items[index]?.focus();
  return true;
}

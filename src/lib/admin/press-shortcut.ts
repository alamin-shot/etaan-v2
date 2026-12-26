const TYPING =
  "input, textarea, select, [contenteditable='true'], [role='textbox']";

// Presses or focuses whatever on the page says it answers to this key (aria-keyshortcuts). An open
// dialog keeps the keys to itself. Returns true when something did.
export function pressShortcut(key: string) {
  const open = [...document.querySelectorAll("dialog[open]")].at(-1);
  const area = open ?? document;
  const target = [
    ...area.querySelectorAll<HTMLElement>("[aria-keyshortcuts]"),
  ].find(
    (one) =>
      one.getAttribute("aria-keyshortcuts") === key && one.checkVisibility(),
  );
  if (target instanceof HTMLInputElement) target.focus();
  else target?.click();
  return Boolean(target);
}

// J and K: the first link of the next or previous row of the list.
export function moveRow(step: 1 | -1) {
  if (document.querySelector("dialog[open]")) return;
  const rows = [...document.querySelectorAll("#main tbody tr")].filter((row) =>
    row.checkVisibility(),
  );
  const now = rows.findIndex((row) => row.contains(document.activeElement));
  const row = rows[now < 0 ? 0 : now + step];
  row?.querySelector<HTMLElement>("a[href]")?.focus();
}

export const isTyping = (target: EventTarget | null) =>
  target instanceof Element && target.matches(TYPING);

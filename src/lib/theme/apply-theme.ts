import { THEME_STORAGE_KEY } from "@/constants/theme/themes";
import type { Theme } from "@/types/theme/theme";

// Sets the theme on <html> and remembers it (localStorage, non-sensitive, D-182).
export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked (private mode); the theme still applies for this page.
  }
}

export function readDomTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

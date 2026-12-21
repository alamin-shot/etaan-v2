import {
  ADMIN_THEME_STORAGE_KEY,
  DEFAULT_ADMIN_THEME,
  SYSTEM_DARK_QUERY,
} from "@/constants/admin/theme";
import { isThemeChoice } from "@/lib/theme/is-theme-choice";
import type { ThemeChoice } from "@/types/theme/theme";

// Shows a choice on <html>: "system" becomes the device's own setting.
export function showAdminTheme(choice: ThemeChoice) {
  const system = matchMedia(SYSTEM_DARK_QUERY).matches ? "dark" : "light";
  document.documentElement.setAttribute(
    "data-theme",
    choice === "system" ? system : choice,
  );
}

// Storage can be blocked (private mode): then the choice lasts for this page only.
export function storeAdminTheme(choice: ThemeChoice) {
  try {
    localStorage.setItem(ADMIN_THEME_STORAGE_KEY, choice);
  } catch {
    // Nothing to do: the theme still applies.
  }
}

export function readAdminTheme(): ThemeChoice {
  try {
    const saved = localStorage.getItem(ADMIN_THEME_STORAGE_KEY);
    return isThemeChoice(saved) ? saved : DEFAULT_ADMIN_THEME;
  } catch {
    return DEFAULT_ADMIN_THEME;
  }
}

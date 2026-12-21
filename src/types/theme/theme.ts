import type { THEME_CHOICES, THEMES } from "@/constants/theme/themes";

export type Theme = (typeof THEMES)[number];

/** Admin only (D-273): a theme, or "system" = follow the device. */
export type ThemeChoice = (typeof THEME_CHOICES)[number];

export type ThemeScriptProps = {
  /** Whose saved theme to apply: the shop's (default) or the admin's own (D-273). */
  app?: "shop" | "admin";
};

export const THEMES = ["light", "dark"] as const;

// What a staff member can choose (D-273); "system" follows the device. The shop has no "system".
export const THEME_CHOICES = [...THEMES, "system"] as const;

export const DEFAULT_THEME = "light";

// localStorage key; non-sensitive (D-182).
export const THEME_STORAGE_KEY = "theme";

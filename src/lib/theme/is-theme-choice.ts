import { THEME_CHOICES } from "@/constants/theme/themes";
import type { ThemeChoice } from "@/types/theme/theme";

export const isThemeChoice = (value: string | null): value is ThemeChoice =>
  THEME_CHOICES.some((choice) => choice === value);

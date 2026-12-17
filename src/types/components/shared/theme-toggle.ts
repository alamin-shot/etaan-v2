import type { Theme } from "@/types/theme/theme";

export type ThemeToggleProps = {
  /** `icon`: header button (desktop); `row`: Switch row in the mobile menu drawer (D-187). */
  variant?: "icon" | "row";
  /** Translated labels (D-187). */
  labels: { toDark: string; toLight: string; row: string };
  /** Called with the new theme after a change (the admin saves it per staff member, D-156). */
  onChange?: (theme: Theme) => void;
  className?: string;
};

export type ThemeToggleProps = {
  /** `icon`: header button (desktop); `row`: Switch row in the mobile menu drawer (D-187). */
  variant?: "icon" | "row";
  /** Translated labels (D-187). */
  labels: { toDark: string; toLight: string; row: string };
  className?: string;
};

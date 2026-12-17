"use client";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/hooks/theme/use-theme";
import type { ThemeToggleProps } from "@/types/components/shared/theme-toggle";

// Light/dark toggle (D-182, D-187). The icon follows the real theme through CSS (dark: variant),
// so it is right on first paint even before the store syncs.
export function ThemeToggle({
  variant = "icon",
  labels,
  onChange,
  className,
}: ThemeToggleProps) {
  const { isDark, toggle } = useTheme();
  const change = () => {
    const next = toggle();
    onChange?.(next);
  };

  if (variant === "row") {
    return (
      <Switch
        label={labels.row}
        checked={isDark}
        onChange={change}
        className={className}
      />
    );
  }

  return (
    <IconButton
      label={isDark ? labels.toLight : labels.toDark}
      onClick={change}
      className={className}
      icon={
        <>
          <Icon name="moon" className="dark:hidden" />
          <Icon name="sun" className="hidden dark:block" />
        </>
      }
    />
  );
}

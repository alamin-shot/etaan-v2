"use client";

import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { SegmentedControl } from "@/components/ui/segmented";
import { useAdminTheme } from "@/hooks/admin/theme/use-admin-theme";
import type { AdminThemeSwitchProps } from "@/types/components/layout/admin";

// Light / Dark / System (D-273): icons in the top bar, with words in the account menu on phones.
export function AdminThemeSwitch({
  t,
  iconsOnly,
  className,
}: AdminThemeSwitchProps) {
  const { choice, choose } = useAdminTheme();
  return (
    <SegmentedControl
      label={t.shell.theme}
      value={choice}
      onChange={choose}
      iconsOnly={iconsOnly}
      className={className}
      options={[
        {
          value: "light",
          label: t.shell.themeLight,
          icon: <AdminIcon name="sun" size={16} />,
        },
        {
          value: "dark",
          label: t.shell.themeDark,
          icon: <AdminIcon name="moon" size={16} />,
        },
        {
          value: "system",
          label: t.shell.themeSystem,
          icon: <AdminIcon name="monitor" size={16} />,
        },
      ]}
    />
  );
}

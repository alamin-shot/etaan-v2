"use client";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useSiteMenu } from "@/hooks/navigation/use-site-menu";
import type { MenuButtonProps } from "@/types/components/layout/navigation";

// ☰ opens the site menu; inside the open menu the ✕ sits in this same spot (D-209).
export function MenuButton({ label }: MenuButtonProps) {
  const { open, openMenu } = useSiteMenu();
  return (
    <IconButton
      label={label}
      icon={<Icon name="menu" />}
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={openMenu}
      className="-ml-2.5"
    />
  );
}

"use client";

import { useShallow } from "zustand/react/shallow";

import { useUiStore } from "@/hooks/store/use-ui-store";
import { isAudience } from "@/lib/catalog/is-audience";
import {
  selectMenuActions,
  selectMenuAudience,
  selectMenuOpen,
} from "@/store/ui/ui-selectors";
import type { SiteMenu } from "@/types/hooks/navigation";

// Super hook for the ☰ menu (D-208): open state + chosen audience from the ui store.
export function useSiteMenu(): SiteMenu {
  const open = useUiStore(selectMenuOpen);
  const audience = useUiStore(selectMenuAudience);
  const { openMenu, closeMenu, setMenuAudience } = useUiStore(
    useShallow(selectMenuActions),
  );

  return {
    open,
    audience,
    openMenu,
    closeMenu,
    toggleMenu: open ? closeMenu : openMenu,
    selectAudience: (id) => {
      if (isAudience(id)) setMenuAudience(id);
    },
  };
}

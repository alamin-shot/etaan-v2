"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import { useAdminUiStoreBase } from "@/store/admin/ui/admin-ui-store";
import {
  selectAdminUiActions,
  selectNavCollapsed,
  selectNavOpen,
} from "@/store/admin/ui/admin-ui-selectors";

// Sidebar state (plan 16 §7): the collapsed rail (remembered) and the mobile drawer, plus the
// current page for aria-current. The saved preference loads after mount (skipHydration).
export function useAdminNav() {
  const collapsed = useAdminUiStore(selectNavCollapsed);
  const open = useAdminUiStore(selectNavOpen);
  const actions = useAdminUiStore(useShallow(selectAdminUiActions));
  const pathname = usePathname();
  useEffect(() => {
    void useAdminUiStoreBase.persist.rehydrate();
  }, []);
  return {
    collapsed,
    open,
    pathname,
    toggleCollapsed: actions.toggleNavCollapsed,
    openNav: () => actions.setNavOpen(true),
    closeNav: () => actions.setNavOpen(false),
  };
}

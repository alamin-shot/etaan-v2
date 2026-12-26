"use client";

import { useRef } from "react";
import { useShallow } from "zustand/react/shallow";

import { useStaffLogout } from "@/hooks/admin/session/use-staff-logout";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { useAdminSessionStore } from "@/hooks/store/use-admin-session-store";
import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import { selectShortcuts } from "@/store/admin/ui/admin-ui-selectors";
import { selectStaff } from "@/store/admin/session/admin-session-selectors";

// The account menu in the top bar (plan 16 §7): who is signed in and "Log out" (every tab).
export function useAdminUserMenu() {
  const staff = useAdminSessionStore(selectStaff);
  const menu = useDisclosure();
  const anchorRef = useRef<HTMLButtonElement>(null);
  const { pending, logOut } = useStaffLogout();
  const { setOpen } = useAdminUiStore(useShallow(selectShortcuts));
  return {
    showShortcuts: () => {
      menu.onClose();
      setOpen(true);
    },
    staff,
    menu,
    anchorRef,
    loggingOut: pending,
    logOut: () => void logOut("user"),
  };
}

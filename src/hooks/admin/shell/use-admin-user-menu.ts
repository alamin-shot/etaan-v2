"use client";

import { useRef } from "react";

import { useStaffTheme } from "@/hooks/admin/shell/use-staff-theme";
import { useStaffLogout } from "@/hooks/admin/session/use-staff-logout";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { useAdminSessionStore } from "@/hooks/store/use-admin-session-store";
import { selectStaff } from "@/store/admin/session/admin-session-selectors";

// The account menu in the top bar (plan 16 §7): who is signed in, the theme (saved per staff
// member) and "Log out" (every tab).
export function useAdminUserMenu() {
  const staff = useAdminSessionStore(selectStaff);
  const menu = useDisclosure();
  const anchorRef = useRef<HTMLButtonElement>(null);
  const { save } = useStaffTheme();
  const { pending, logOut } = useStaffLogout();
  return {
    staff,
    menu,
    anchorRef,
    saveTheme: save,
    loggingOut: pending,
    logOut: () => void logOut("user"),
  };
}

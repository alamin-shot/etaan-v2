"use client";

import { useEffect } from "react";

import { useAdminSessionStore } from "@/hooks/store/use-admin-session-store";
import { applyTheme, readDomTheme } from "@/lib/theme/apply-theme";
import { selectStaff } from "@/store/admin/session/admin-session-selectors";
import type { Theme } from "@/types/theme/theme";

const service = () => import("@/services/admin/staff-preferences");

// The theme follows the staff member across devices (D-156): a saved choice that differs from
// this browser's is applied once; every change is saved (a failed save only loses the sync).
export function useStaffTheme() {
  const saved = useAdminSessionStore(selectStaff).theme;
  useEffect(() => {
    if (saved && saved !== readDomTheme()) applyTheme(saved);
  }, [saved]);
  return {
    save: (theme: Theme) => {
      void service().then((module) => module.saveStaffPreferences({ theme }));
    },
  };
}

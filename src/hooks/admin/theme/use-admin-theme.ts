"use client";

import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import { showAdminTheme, storeAdminTheme } from "@/lib/admin/theme/admin-theme";
import {
  selectSetThemeChoice,
  selectThemeChoice,
} from "@/store/admin/ui/admin-ui-selectors";
import type { ThemeChoice } from "@/types/theme/theme";

const service = () => import("@/services/admin/staff-preferences");

// The Light / Dark / System switch (D-156, D-273): applied and remembered at once, then saved for
// the staff member (a failed save only loses the sync to other devices).
export function useAdminTheme() {
  const choice = useAdminUiStore(selectThemeChoice);
  const setChoice = useAdminUiStore(selectSetThemeChoice);
  const choose = (theme: ThemeChoice) => {
    showAdminTheme(theme);
    storeAdminTheme(theme);
    setChoice(theme);
    void service().then((module) => module.saveStaffPreferences({ theme }));
  };
  return { choice, choose };
}

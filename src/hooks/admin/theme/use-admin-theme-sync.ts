"use client";

import { useEffect } from "react";

import {
  ADMIN_THEME_STORAGE_KEY,
  SYSTEM_DARK_QUERY,
} from "@/constants/admin/theme";
import { useAdminSessionStore } from "@/hooks/store/use-admin-session-store";
import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import {
  readAdminTheme,
  showAdminTheme,
  storeAdminTheme,
} from "@/lib/admin/theme/admin-theme";
import { selectStaff } from "@/store/admin/session/admin-session-selectors";
import { selectSetThemeChoice } from "@/store/admin/ui/admin-ui-selectors";

// Keeps the theme right after load (used once, by AdminSessionWatcher): the staff member's saved
// choice wins over this browser's, "system" follows the device live, other tabs' changes apply.
export function useAdminThemeSync() {
  const saved = useAdminSessionStore(selectStaff).theme;
  const setChoice = useAdminUiStore(selectSetThemeChoice);

  useEffect(() => {
    if (saved) storeAdminTheme(saved);
  }, [saved]);

  useEffect(() => {
    const sync = () => {
      const choice = readAdminTheme();
      showAdminTheme(choice);
      setChoice(choice);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === ADMIN_THEME_STORAGE_KEY) sync();
    };
    sync();
    const system = matchMedia(SYSTEM_DARK_QUERY);
    system.addEventListener("change", sync);
    window.addEventListener("storage", onStorage);
    return () => {
      system.removeEventListener("change", sync);
      window.removeEventListener("storage", onStorage);
    };
  }, [saved, setChoice]);
}

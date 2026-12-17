"use client";

import { useEffect } from "react";

import { THEME_STORAGE_KEY } from "@/constants/theme/themes";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { selectSetTheme, selectTheme } from "@/store/ui/ui-selectors";
import { applyTheme, readDomTheme } from "@/lib/theme/apply-theme";

// Theme state for the toggle (D-182, D-187): syncs from <html> after mount, saves the choice,
// and follows changes made in other tabs (storage event).
export function useTheme() {
  const theme = useUiStore(selectTheme);
  const setTheme = useUiStore(selectSetTheme);

  useEffect(() => {
    setTheme(readDomTheme());
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const next = event.newValue === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      setTheme(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [setTheme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
    return next;
  };

  return { theme, isDark: theme === "dark", toggle };
}

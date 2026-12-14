import { create } from "zustand";
import { devtools } from "zustand/middleware";

import { AUDIENCES } from "@/constants/catalog/audiences";
import { DEFAULT_THEME } from "@/constants/theme/themes";
import type { UiStore } from "@/types/store/ui";

// Module-level store (§10.7): client-only UI state, never user data. Theme starts at the server
// default and is synced from <html data-theme> after mount (use-theme), so first renders match.
// The menu starts closed on the first audience, the same on server and client.
export const useUiStoreBase = create<UiStore>()(
  devtools(
    (set) => ({
      theme: DEFAULT_THEME,
      menuOpen: false,
      menuAudience: AUDIENCES[0],
      productDrawer: null,
      setTheme: (theme) => set({ theme }, false, "ui/setTheme"),
      openMenu: () => set({ menuOpen: true }, false, "ui/openMenu"),
      closeMenu: () => set({ menuOpen: false }, false, "ui/closeMenu"),
      setMenuAudience: (menuAudience) =>
        set({ menuAudience }, false, "ui/setMenuAudience"),
      setProductDrawer: (productDrawer) =>
        set({ productDrawer }, false, "ui/setProductDrawer"),
    }),
    { name: "ui", enabled: process.env.NODE_ENV === "development" },
  ),
);

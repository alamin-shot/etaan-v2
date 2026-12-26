import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

import { DEFAULT_ADMIN_THEME } from "@/constants/admin/theme";
import { ADMIN_UI_STORAGE_KEY } from "@/constants/admin/ui";
import { persistedAdminUiSchema } from "@/validations/store/persisted-admin-ui-schema";
import type { AdminUiStore, PersistedAdminUi } from "@/types/store/admin";

// Module-level store (§10.7): client-only shell state, never user data. The collapsed sidebar
// and table density persist (localStorage, version 2); skipHydration so the first render matches the
// server, useAdminNav rehydrates after mount. Bad stored data is dropped.
export const useAdminUiStoreBase = create<AdminUiStore>()(
  devtools(
    persist(
      (set) => ({
        navCollapsed: false,
        navOpen: false,
        paletteOpen: false,
        selection: [],
        density: "comfortable",
        themeChoice: DEFAULT_ADMIN_THEME,
        shortcuts: true,
        shortcutsOpen: false,
        setShortcuts: (shortcuts) =>
          set({ shortcuts }, false, "admin/setShortcuts"),
        setShortcutsOpen: (shortcutsOpen) =>
          set({ shortcutsOpen }, false, "admin/setShortcutsOpen"),
        notice: null,
        setNotice: (notice) => set({ notice }, false, "admin/setNotice"),
        itemProblems: null,
        setItemProblems: (itemProblems) =>
          set({ itemProblems }, false, "admin/setItemProblems"),
        toggleNavCollapsed: () =>
          set(
            (state) => ({ navCollapsed: !state.navCollapsed }),
            false,
            "admin/toggleNav",
          ),
        setNavOpen: (navOpen) => set({ navOpen }, false, "admin/setNavOpen"),
        setPaletteOpen: (paletteOpen) =>
          set({ paletteOpen }, false, "admin/setPaletteOpen"),
        toggleSelected: (id) =>
          set(
            ({ selection }) => ({
              selection: selection.includes(id)
                ? selection.filter((item) => item !== id)
                : [...selection, id],
            }),
            false,
            "admin/toggleSelected",
          ),
        setSelection: (selection) =>
          set({ selection }, false, "admin/setSelection"),
        setDensity: (density) => set({ density }, false, "admin/setDensity"),
        setThemeChoice: (themeChoice) =>
          set({ themeChoice }, false, "admin/setThemeChoice"),
      }),
      {
        name: ADMIN_UI_STORAGE_KEY,
        version: 2,
        storage: createJSONStorage(() => localStorage),
        skipHydration: true,
        partialize: (state): PersistedAdminUi => ({
          navCollapsed: state.navCollapsed,
          density: state.density,
          shortcuts: state.shortcuts,
        }),
        migrate: (stored): PersistedAdminUi => {
          const parsed = persistedAdminUiSchema.safeParse(stored);
          return parsed.success
            ? parsed.data
            : { navCollapsed: false, density: "comfortable", shortcuts: true };
        },
        merge: (stored, current) => {
          const parsed = persistedAdminUiSchema.safeParse(stored);
          return parsed.success ? { ...current, ...parsed.data } : current;
        },
      },
    ),
    { name: "admin-ui", enabled: process.env.NODE_ENV === "development" },
  ),
);

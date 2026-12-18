import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

import { ADMIN_UI_STORAGE_KEY } from "@/constants/admin/ui";
import { persistedAdminUiSchema } from "@/validations/store/persisted-admin-ui-schema";
import type { AdminUiStore, PersistedAdminUi } from "@/types/store/admin";

// Module-level store (§10.7): client-only shell state, never user data. Only the collapsed
// sidebar is persisted (localStorage, version 1); skipHydration so the first render matches the
// server, useAdminNav rehydrates after mount. Bad stored data is dropped.
export const useAdminUiStoreBase = create<AdminUiStore>()(
  devtools(
    persist(
      (set) => ({
        navCollapsed: false,
        navOpen: false,
        paletteOpen: false,
        selection: [],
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
      }),
      {
        name: ADMIN_UI_STORAGE_KEY,
        version: 1,
        storage: createJSONStorage(() => localStorage),
        skipHydration: true,
        partialize: (state): PersistedAdminUi => ({
          navCollapsed: state.navCollapsed,
        }),
        migrate: (stored): PersistedAdminUi => {
          const parsed = persistedAdminUiSchema.safeParse(stored);
          return parsed.success ? parsed.data : { navCollapsed: false };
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

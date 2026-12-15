import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

import { AUDIENCES } from "@/constants/catalog/audiences";
import { PROMPT_STORAGE_KEY } from "@/constants/auth/login-prompts";
import { DEFAULT_THEME } from "@/constants/theme/themes";
import { uiFeedbackSlice } from "@/store/ui/ui-feedback-slice";
import { persistedUiSchema } from "@/validations/store/persisted-ui-schema";
import type { UiStore } from "@/types/store/ui";
import type { PersistedUi } from "@/types/store/ui-feedback";

// Module-level store (§10.7): client-only UI state, never user data. Theme starts at the server
// default and is synced from <html data-theme> after mount (use-theme), so first renders match.
// Only `promptDismissals` is persisted (localStorage, §7b): skipHydration so server and first
// client render agree; useLoginPrompt rehydrates after mount. Version 1; bad data is dropped.
export const useUiStoreBase = create<UiStore>()(
  devtools(
    persist(
      (set, get) => ({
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
        ...uiFeedbackSlice(set, get),
      }),
      {
        name: PROMPT_STORAGE_KEY,
        version: 1,
        storage: createJSONStorage(() => localStorage),
        skipHydration: true,
        partialize: (state): PersistedUi => ({
          promptDismissals: state.promptDismissals,
        }),
        migrate: (persisted): PersistedUi => {
          const parsed = persistedUiSchema.safeParse(persisted);
          return parsed.success ? parsed.data : { promptDismissals: {} };
        },
        merge: (persisted, current) => {
          const parsed = persistedUiSchema.safeParse(persisted);
          return parsed.success ? { ...current, ...parsed.data } : current;
        },
      },
    ),
    { name: "ui", enabled: process.env.NODE_ENV === "development" },
  ),
);

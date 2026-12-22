import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

import { CODE_SENT_STORAGE_KEY } from "@/constants/auth/code-sent";
import { codeSentSchema } from "@/validations/store/code-sent-schema";
import type { CodeSentState, CodeSentStore } from "@/types/store/code-sent";

// Module-level store (§10.7): written only in the browser and never read while rendering.
// sessionStorage, so it survives a reload and ends with the tab (D-289). Never a phone or email.
export const useCodeSentStoreBase = create<CodeSentStore>()(
  devtools(
    persist(
      (set, get) => ({
        waits: {},
        remember: (key, until, now) => {
          const open = Object.entries(get().waits).filter(([, at]) => at > now);
          set({ waits: { ...Object.fromEntries(open), [key]: until } });
        },
        forget: (key) => {
          const rest = Object.entries(get().waits).filter(([k]) => k !== key);
          set({ waits: Object.fromEntries(rest) });
        },
        forgetAll: () => set({ waits: {} }),
      }),
      {
        name: CODE_SENT_STORAGE_KEY,
        version: 1,
        storage: createJSONStorage(() => sessionStorage),
        skipHydration: true,
        partialize: (state): CodeSentState => ({ waits: state.waits }),
        merge: (persisted, current) => {
          const parsed = codeSentSchema.safeParse(persisted);
          return parsed.success ? { ...current, ...parsed.data } : current;
        },
      },
    ),
    { name: "code-sent", enabled: process.env.NODE_ENV === "development" },
  ),
);

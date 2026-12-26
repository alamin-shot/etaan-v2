import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  FORM_DRAFT_KEY,
  FORM_DRAFT_VERSION,
} from "@/constants/admin/form-draft";
import type { FormDraftStore } from "@/types/store/form-draft";

// Unsaved products, collections, purchases and offers: this browser tab only, never personal data.
// Module-level is safe: the server never writes to it, and pages render the same without it.
export const formDraftStore = create<FormDraftStore>()(
  persist(
    (set) => ({
      drafts: {},
      keep: (name, draft) =>
        set(({ drafts }) => ({ drafts: { ...drafts, [name]: draft } })),
      forget: (name) =>
        set(({ drafts }) => ({ drafts: { ...drafts, [name]: undefined } })),
    }),
    {
      name: FORM_DRAFT_KEY,
      version: FORM_DRAFT_VERSION,
      // Drafts of an older shape are dropped.
      migrate: () => ({ drafts: {} }),
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ drafts }) => ({ drafts }),
      skipHydration: true,
    },
  ),
);

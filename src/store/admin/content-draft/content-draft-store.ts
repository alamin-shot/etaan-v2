import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  CONTENT_DRAFT_KEY,
  CONTENT_DRAFT_VERSION,
} from "@/constants/admin/content-draft";
import type { ContentDraftStore } from "@/types/store/content-draft";

// Unsaved page texts (plan 24 H): this browser tab only, page texts only. Module-level is safe: the
// server never writes to it and the page renders the same without it (read after mount).
export const contentDraftStore = create<ContentDraftStore>()(
  persist(
    (set) => ({
      drafts: {},
      keep: (slug, draft) =>
        set(({ drafts }) => ({ drafts: { ...drafts, [slug]: draft } })),
      forget: (slug) =>
        set(({ drafts }) => ({ drafts: { ...drafts, [slug]: undefined } })),
    }),
    {
      name: CONTENT_DRAFT_KEY,
      version: CONTENT_DRAFT_VERSION,
      // Drafts of an older shape are dropped.
      migrate: () => ({ drafts: {} }),
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ drafts }) => ({ drafts }),
      skipHydration: true,
    },
  ),
);

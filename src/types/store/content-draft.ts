import type { PageFormValues } from "@/types/forms/admin-content";

/** Unsaved page texts by page, with the version they started from. No personal data. */
export type ContentDraft = { version: number; values: PageFormValues };

export type ContentDraftStore = {
  drafts: Partial<Record<string, ContentDraft>>;
  keep: (slug: string, draft: ContentDraft) => void;
  forget: (slug: string) => void;
};

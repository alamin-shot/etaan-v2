import type { ContentDraftStore } from "@/types/store/content-draft";

export const selectDraft = (slug: string) => (state: ContentDraftStore) =>
  state.drafts[slug];
export const selectKeepDraft = (state: ContentDraftStore) => state.keep;
export const selectForgetDraft = (state: ContentDraftStore) => state.forget;

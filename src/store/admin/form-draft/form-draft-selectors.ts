import type { FormDraftStore } from "@/types/store/form-draft";

export const selectFormDraft = (name: string) => (state: FormDraftStore) =>
  state.drafts[name];
export const selectKeepFormDraft = (state: FormDraftStore) => state.keep;
export const selectForgetFormDraft = (state: FormDraftStore) => state.forget;

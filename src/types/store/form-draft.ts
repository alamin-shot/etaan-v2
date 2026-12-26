import type { FieldValues } from "react-hook-form";

/** Unsaved values of an editor by its name, with the version they started from. No personal data. */
export type FormDraft = { version: number; values: FieldValues };

export type FormDraftStore = {
  drafts: Partial<Record<string, FormDraft>>;
  keep: (name: string, draft: FormDraft) => void;
  forget: (name: string) => void;
};

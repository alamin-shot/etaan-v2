"use client";

import { useEffect, useState } from "react";
import type { UseFormReturn } from "react-hook-form";

import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import { useContentDraftStore } from "@/hooks/store/use-content-draft-store";
import {
  selectDraft,
  selectForgetDraft,
  selectKeepDraft,
} from "@/store/admin/content-draft/content-draft-selectors";
import { contentDraftStore } from "@/store/admin/content-draft/content-draft-store";
import type { PageFormValues } from "@/types/forms/admin-content";
import type { ContentDraft } from "@/types/store/content-draft";

const SAVE_DELAY_MS = 600;

// Typing is kept in this tab, so a reload or an expired session loses nothing. A draft is offered
// again only for the version it started from: it must never undo a colleague's newer text.
export function usePageDraft(
  slug: string,
  version: number,
  form: UseFormReturn<PageFormValues>,
) {
  const draft = useContentDraftStore(selectDraft(slug));
  const keep = useContentDraftStore(selectKeepDraft);
  const forgetDraft = useContentDraftStore(selectForgetDraft);
  const [offered, setOffered] = useState<ContentDraft | null>(null);
  const save = useDebouncedCallback(() => {
    if (form.formState.isDirty)
      keep(slug, { version, values: form.getValues() });
  }, SAVE_DELAY_MS);
  useEffect(() => {
    const { persist } = contentDraftStore;
    const stop = persist.onFinishHydration((state) => {
      const found = selectDraft(slug)(state);
      setOffered(found?.version === version ? found : null);
    });
    void persist.rehydrate();
    return stop;
  }, [slug, version]);
  useEffect(
    () => form.subscribe({ formState: { values: true }, callback: save }),
    [form, save],
  );
  const forget = () => {
    setOffered(null);
    forgetDraft(slug);
  };
  return {
    hasDraft: offered !== null && draft !== undefined,
    forget,
    restore: () => {
      if (offered) form.reset(offered.values, { keepDefaultValues: true });
      setOffered(null);
    },
  };
}

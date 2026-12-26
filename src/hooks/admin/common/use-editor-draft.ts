"use client";

import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import { useFormDraftStore } from "@/hooks/store/use-form-draft-store";
import {
  selectForgetFormDraft,
  selectFormDraft,
  selectKeepFormDraft,
} from "@/store/admin/form-draft/form-draft-selectors";
import { formDraftStore } from "@/store/admin/form-draft/form-draft-store";
import { without } from "@/lib/without";
import type { EditorDraftProps } from "@/types/components/shared/admin-editor";
import type { FormDraft } from "@/types/store/form-draft";

const SAVE_DELAY_MS = 600;

// What staff type is kept in this tab, so a reload or an expired session loses nothing. It is offered
// again only for the version it started from: it must never undo a colleague's newer change. Saved or
// discarded: the draft is gone.
export function useEditorDraft({ name, version, leaveOut }: EditorDraftProps) {
  const form = useFormContext();
  const keep = useFormDraftStore(selectKeepFormDraft);
  const forget = useFormDraftStore(selectForgetFormDraft);
  const [offered, setOffered] = useState<FormDraft | null>(null);
  const save = useDebouncedCallback(() => {
    if (!form.formState.isDirty) return;
    const values = form.getValues();
    keep(name, { version, values: without(values, leaveOut ?? "") });
  }, SAVE_DELAY_MS);
  useEffect(() => {
    const { persist } = formDraftStore;
    const stop = persist.onFinishHydration((state) => {
      const found = selectFormDraft(name)(state);
      setOffered(found?.version === version ? found : null);
    });
    void persist.rehydrate();
    return stop;
  }, [name, version]);
  useEffect(
    () => form.subscribe({ formState: { values: true }, callback: save }),
    [form, save],
  );
  const { isSubmitSuccessful } = form.formState;
  useEffect(() => {
    if (isSubmitSuccessful) forget(name);
  }, [isSubmitSuccessful, forget, name]);
  return {
    found: offered !== null,
    forget: () => {
      setOffered(null);
      forget(name);
    },
    restore: () => {
      const values = { ...form.getValues(), ...offered?.values };
      form.reset(values, { keepDefaultValues: true });
      setOffered(null);
    },
  };
}

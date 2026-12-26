"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import { UNDO_SECONDS } from "@/constants/admin/items";
import { useActionKey } from "@/hooks/admin/common/use-action-key";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { problemText } from "@/lib/admin/problem-text";
import { isSaveNext } from "@/lib/dom/is-save-next";
import { selectPushToast } from "@/store/ui/ui-selectors";
import type {
  AdminEditorInput,
  AdminEditorState,
} from "@/types/hooks/admin-editor";

// One editable item (plan 24): check, save with the version staff saw (D-257 Q7), then "saved". An
// error code becomes a sentence at its field or above the form; an old version asks for a reload.
export function useAdminEditor<
  V extends FieldValues,
  R extends { version: number },
  M,
>(input: AdminEditorInput<V, R, M>): AdminEditorState<V> {
  const { ui, problems, fields } = input;
  const router = useRouter();
  const key = useActionKey();
  const pushToast = useUiStore(selectPushToast);
  const form = useForm<V>({
    resolver: useLazyZodResolver(input.loadSchema, input.messages),
    defaultValues: input.initial,
  });
  const [version, setVersion] = useState(input.version);
  const [notice, setNotice] = useState<string | null>(null);
  const [stale, setStale] = useState(false);
  return {
    form,
    notice,
    stale,
    dirty: form.formState.isDirty,
    saving: form.formState.isSubmitting,
    discard: () => form.reset(),
    reload: () => window.location.reload(),
    onSubmit: async (values, event) => {
      setNotice(null);
      const result = await input.save(values, { version, key: key.current() });
      key.settle(result);
      if (!result.ok) {
        const { code } = result.error;
        if (code === "VERSION_CONFLICT") return setStale(true);
        const message = problemText(result.error, problems, ui.editor.failed);
        const field = fields?.[code] ?? "root";
        return form.setError(field, { message }, { shouldFocus: true });
      }
      if (isSaveNext(event)) {
        form.reset(input.initial);
        return pushToast(ui.editor.savedNext, { seconds: UNDO_SECONDS });
      }
      form.reset(input.toForm(result.data));
      if (input.onSaved) return input.onSaved(result.data);
      setVersion(result.data.version);
      setNotice(ui.editor.saved);
      router.refresh();
    },
  };
}

"use client";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { usePageDraft } from "@/hooks/admin/content/use-page-draft";
import { toPageForm, toPageWrite } from "@/lib/admin/content/page-form";
import { loadPageFormSchema } from "@/lib/admin/form-loaders/content";
import type { PageFormProps } from "@/types/components/pages/admin-content-page";
import type { PageFormState } from "@/types/hooks/admin-content";

const service = () => import("@/services/admin/content");

// One information page: title, text and questions, with a draft while it isn't saved.
export function usePageForm({ saved, t, ui }: PageFormProps): PageFormState {
  const { slug, version } = saved;
  const editor = useAdminEditor({
    initial: toPageForm(saved),
    version,
    loadSchema: loadPageFormSchema,
    messages: t.errors,
    save: async (values, meta) => {
      const body = toPageWrite(values, {
        version: meta.version,
        hidden: saved.hidden,
      });
      const result = await (await service()).saveContentPage(slug, body);
      if (result.ok) draft.forget();
      return result;
    },
    toForm: toPageForm,
    problems: {},
    ui,
  });
  const draft = usePageDraft(slug, version, editor.form);
  return {
    ...draft,
    editor: {
      ...editor,
      discard: () => {
        editor.discard();
        draft.forget();
      },
    },
  };
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadPageSeoFormSchema } from "@/lib/admin/schema-loaders";
import type { PageSeoFormValues } from "@/types/forms/admin-page-seo";
import type {
  PageSeoEditorInput,
  PageSeoEditorState,
} from "@/types/hooks/admin-seo";

const service = () => import("@/services/admin/page-seo");

// Save a page's search text (L4, D-278) with the version check (D-257 Q7).
export function usePageSeoEditor({
  page,
  t,
}: PageSeoEditorInput): PageSeoEditorState {
  const router = useRouter();
  const resolver = useLazyZodResolver(loadPageSeoFormSchema, t.errors);
  const form = useForm<PageSeoFormValues>({
    resolver,
    defaultValues: { seoTitle: page.title, seoDescription: page.description },
  });
  const [version, setVersion] = useState(page.version);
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
    onSubmit: async ({ seoTitle, seoDescription }) => {
      setNotice(null);
      const api = await service();
      const result = await api.updatePageSeo(page.type, page.id, {
        title: seoTitle,
        description: seoDescription,
        version,
      });
      if (!result.ok) {
        if (result.error.code === "VERSION_CONFLICT") return setStale(true);
        return form.setError("root", { message: t.errors.failed });
      }
      const saved = result.data;
      form.reset({ seoTitle: saved.title, seoDescription: saved.description });
      setVersion(saved.version);
      setNotice(t.saved);
      router.refresh();
    },
  };
}

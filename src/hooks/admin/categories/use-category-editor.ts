"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import {
  categoryEditorHref,
  toCategoryCreate,
  toCategoryForm,
  toCategoryUpdate,
} from "@/lib/admin/categories/category-form-values";
import { saveWithAddress } from "@/lib/admin/save-with-address";
import { loadCategoryFormSchema } from "@/lib/admin/schema-loaders";
import type { CategoryFormValues } from "@/types/forms/admin-category";
import type {
  CategoryEditorInput,
  CategoryEditorState,
} from "@/types/hooks/admin-categories";

const service = () => import("@/services/admin/categories");

// Create or save a category (L3, D-268) with the version check (D-257 Q7). A new one gets its
// address from its name, and the editor opens there.
export function useCategoryEditor({
  path,
  version: startVersion,
  initial,
  withImage,
  t,
}: CategoryEditorInput): CategoryEditorState {
  const router = useRouter();
  const resolver = useLazyZodResolver(loadCategoryFormSchema, t.errors);
  const form = useForm<CategoryFormValues>({
    resolver,
    defaultValues: initial,
  });
  const [version, setVersion] = useState(startVersion);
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
    onSubmit: async (values) => {
      setNotice(null);
      const api = await service();
      const result = path
        ? await api.updateCategory(
            path,
            toCategoryUpdate(values, version, withImage),
          )
        : await saveWithAddress(values.name, (slug) =>
            api.createCategory(
              toCategoryCreate({ ...values, slug }, withImage),
            ),
          );
      if (!result.ok) {
        if (result.error.code === "VERSION_CONFLICT") return setStale(true);
        return form.setError("root", { message: t.errors.failed });
      }
      form.reset(toCategoryForm(result.data));
      if (result.data.id !== path) {
        return router.replace(categoryEditorHref(result.data.id));
      }
      setVersion(result.data.version);
      setNotice(t.saved);
      router.refresh();
    },
  };
}

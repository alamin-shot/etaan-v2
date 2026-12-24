"use client";

import { useForm } from "react-hook-form";

import { firstErrorTab } from "@/lib/admin/products/first-error-tab";
import { useEditorChoices } from "@/hooks/admin/products/use-editor-choices";
import { useEditorTab } from "@/hooks/admin/products/use-editor-tab";
import { useProductActions } from "@/hooks/admin/products/use-product-actions";
import { useProductSave } from "@/hooks/admin/products/use-product-save";
import { useUnsavedChangesGuard } from "@/hooks/common/use-unsaved-changes-guard";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadProductFormSchema } from "@/lib/admin/schema-loaders";
import type { ProductFormValues } from "@/types/forms/admin-product";
import type {
  ProductEditorInput,
  ProductEditorState,
} from "@/types/hooks/admin-product-editor";

// The product editor (plan 17 §1, D-262): one form over all tabs, the tab in the URL, save with
// the version check, duplicate / delete, and the unsaved-changes guard.
export function useProductEditor({
  productId,
  version,
  initial,
  options,
  tabs,
  can,
  t,
}: ProductEditorInput): ProductEditorState {
  const resolver = useLazyZodResolver(loadProductFormSchema, t.errors);
  const form = useForm<ProductFormValues>({ resolver, defaultValues: initial });
  const tab = useEditorTab(tabs);
  const { isDirty, isSubmitting } = form.formState;
  return {
    form,
    tab,
    onInvalid: (errors) => tab.setTab(firstErrorTab(Object.keys(errors))),
    save: useProductSave(form, productId, version, can, t, () =>
      tab.setTab("basics"),
    ),
    actions: useProductActions(productId, t),
    guard: useUnsavedChangesGuard(isDirty && !isSubmitting),
    choices: useEditorChoices(form, options),
    dirty: isDirty,
    saving: isSubmitting,
    discard: () => form.reset(),
  };
}

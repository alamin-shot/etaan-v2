"use client";

import { CategoryFields } from "./CategoryFields";
import { Form, FormAlert } from "@/components/shared/form";
import { SaveBar } from "@/components/shared/admin/SaveBar";
import { Button } from "@/components/ui/button";
import { useCategoryEditor } from "@/hooks/admin/categories/use-category-editor";
import type { CategoryFormProps } from "@/types/components/pages/admin-category-editor";

// The category form leaf (L3): one form; locked for roles that may only view.
export function CategoryForm({
  category,
  initial,
  canSave,
  ...rest
}: CategoryFormProps) {
  const e = rest.t.categoryEditor;
  const editor = useCategoryEditor({
    path: category?.id ?? null,
    version: category?.version ?? 1,
    initial,
    withImage: rest.withImage,
    t: e,
  });
  const root = editor.form.formState.errors.root?.message;
  const notice = !canSave
    ? e.readOnly
    : !category
      ? e.newHidden
      : category.scope === "text"
        ? e.textOnly
        : null;
  return (
    <Form
      form={editor.form}
      onSubmit={editor.onSubmit}
      className="flex flex-col gap-4"
    >
      {notice ? <FormAlert tone="info">{notice}</FormAlert> : null}
      {editor.stale ? (
        <div className="flex flex-wrap items-center gap-3">
          <FormAlert tone="error">{e.errors.stale}</FormAlert>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={editor.reload}
          >
            {e.actions.reload}
          </Button>
        </div>
      ) : null}
      {root ? <FormAlert tone="error">{root}</FormAlert> : null}
      <fieldset disabled={!canSave} className="min-w-0">
        <CategoryFields category={category} {...rest} />
      </fieldset>
      {canSave ? (
        <SaveBar
          always={!category}
          dirty={editor.dirty}
          saving={editor.saving}
          saved={editor.notice}
          save={category ? e.actions.save : e.actions.create}
          savingLabel={e.actions.saving}
          onDiscard={editor.discard}
          t={rest.t.saveBar}
        />
      ) : null}
    </Form>
  );
}

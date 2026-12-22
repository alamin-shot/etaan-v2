"use client";

import { CategoryFields } from "./CategoryFields";
import { Form, FormAlert } from "@/components/shared/form";
import { StickyActions } from "@/components/shared/admin/StickyActions";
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
      {editor.notice ? (
        <FormAlert tone="info">{editor.notice}</FormAlert>
      ) : null}
      {root ? <FormAlert tone="error">{root}</FormAlert> : null}
      <fieldset disabled={!canSave} className="min-w-0">
        <CategoryFields category={category} {...rest} />
      </fieldset>
      {canSave ? (
        <StickyActions>
          <Button
            type="submit"
            loading={editor.saving}
            loadingLabel={e.actions.saving}
          >
            {category ? e.actions.save : e.actions.create}
          </Button>
        </StickyActions>
      ) : null}
    </Form>
  );
}

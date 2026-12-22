"use client";

import { SeoFields } from "@/components/shared/admin/seo/SeoFields";
import { StickyActions } from "@/components/shared/admin/StickyActions";
import { Form, FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { usePageSeoEditor } from "@/hooks/admin/seo/use-page-seo-editor";
import type { PageSeoFormProps } from "@/types/components/pages/admin-seo";

// The page SEO form leaf (L4, D-278); locked for roles that may only view.
export function PageSeoForm({
  page,
  defaults,
  siteName,
  url,
  canSave,
  t,
}: PageSeoFormProps) {
  const e = t.seo.editor;
  const editor = usePageSeoEditor({ page, t: e });
  const root = editor.form.formState.errors.root?.message;
  return (
    <Form
      form={editor.form}
      onSubmit={editor.onSubmit}
      className="flex flex-col gap-4"
    >
      {canSave ? null : <FormAlert tone="info">{e.readOnly}</FormAlert>}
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
        <Card variant="outlined" className="shadow-sm">
          <SeoFields
            siteName={siteName}
            withBrand={page.id !== "home"}
            url={url}
            defaults={defaults}
            labels={{
              title: e.fields.title,
              description: e.fields.description,
            }}
            hints={{
              title: e.fields.titleHint,
              description: e.fields.descriptionHint,
            }}
            t={t.seoFields}
          />
        </Card>
      </fieldset>
      {canSave ? (
        <StickyActions>
          <Button
            type="submit"
            loading={editor.saving}
            loadingLabel={e.actions.saving}
          >
            {e.actions.save}
          </Button>
        </StickyActions>
      ) : null}
    </Form>
  );
}

"use client";

import type { ReactNode } from "react";

import { Form, FormAlert } from "@/components/shared/form";
import { EditorActions } from "@/components/pages/admin-product-editor/editor/EditorActions";
import { EditorDialogs } from "@/components/pages/admin-product-editor/editor/EditorDialogs";
import { PhotosTab } from "@/components/pages/admin-product-editor/photos/PhotosTab";
import { BasicsTab } from "@/components/pages/admin-product-editor/tabs/BasicsTab";
import { SeoTab } from "@/components/pages/admin-product-editor/tabs/SeoTab";
import { VariantsTab } from "@/components/pages/admin-product-editor/tabs/VariantsTab";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { useProductEditor } from "@/hooks/admin/products/use-product-editor";
import type { ProductEditorProps } from "@/types/components/pages/admin-product-editor";

// The editor leaf (plan 17 §1, D-262): one form across the tabs; History comes from the server.
export function ProductEditor(props: ProductEditorProps) {
  const { productId, name, options, can, deletable, history, t } = props;
  const e = t.productEditor;
  const editor = useProductEditor({ ...props, t: e });
  const { save, actions, choices } = editor;
  const readOnly = productId ? !can.edit : !can.create;
  // A role that may only view gets every field disabled; the tabs still switch.
  const locked = (content: ReactNode) => (
    <fieldset disabled={readOnly} className="min-w-0">
      {content}
    </fieldset>
  );
  const panels = {
    basics: locked(<BasicsTab options={options} choices={choices} t={t} />),
    variants: locked(
      <VariantsTab productId={productId} choices={choices} t={e} />,
    ),
    photos: locked(<PhotosTab choices={choices} t={e} />),
    seo: locked(<SeoTab choices={choices} t={e} />),
    history,
  };

  const rootError = editor.form.formState.errors.root?.message;
  return (
    <Form
      form={editor.form}
      onSubmit={save.onSubmit}
      onInvalid={editor.onInvalid}
      className="flex flex-col gap-4"
    >
      {readOnly ? <FormAlert tone="info">{e.readOnly}</FormAlert> : null}
      {save.stale ? (
        <div className="flex flex-wrap items-center gap-3">
          <FormAlert tone="error">{e.errors.stale}</FormAlert>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={save.reload}
          >
            {e.actions.reload}
          </Button>
        </div>
      ) : null}
      {save.notice ? <FormAlert tone="info">{save.notice}</FormAlert> : null}
      {rootError ? <FormAlert tone="error">{rootError}</FormAlert> : null}
      {actions.error ? (
        <FormAlert tone="error">{actions.error}</FormAlert>
      ) : null}
      <Tabs
        label={e.tabs.label}
        value={editor.tab.tab}
        onChange={editor.tab.setTab}
        items={props.tabs.map((id) => ({
          id,
          label: e.tabs[id],
          content: panels[id],
        }))}
      />
      {readOnly ? null : (
        <EditorActions
          isNew={!productId}
          can={can}
          deletable={deletable}
          dirty={editor.dirty}
          saving={editor.saving}
          actions={actions}
          t={e}
        />
      )}
      <EditorDialogs name={name} guard={editor.guard} actions={actions} t={t} />
    </Form>
  );
}

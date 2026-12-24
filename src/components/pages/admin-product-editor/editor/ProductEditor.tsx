"use client";

import { Suspense } from "react";
import type { ReactNode } from "react";

import { Form, FormAlert } from "@/components/shared/form";
import { EditorDialogs } from "@/components/pages/admin-product-editor/editor/EditorDialogs";
import { EditorFooter } from "@/components/pages/admin-product-editor/editor/EditorFooter";
import { PhotosTab } from "@/components/pages/admin-product-editor/photos/PhotosTab";
import { BasicsTab } from "@/components/pages/admin-product-editor/tabs/BasicsTab";
import { SaveAlerts } from "@/components/pages/admin-product-editor/editor/SaveAlerts";
import { VariantsPanel } from "@/components/pages/admin-product-editor/editor/VariantsPanel";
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
  const stockEditable = productId !== null && can.stock;
  // A role that may only view gets every field disabled; the tabs still switch.
  const locked = (content: ReactNode) => (
    <fieldset disabled={readOnly} className="min-w-0">
      {content}
    </fieldset>
  );
  const panels = {
    basics: locked(<BasicsTab options={options} choices={choices} t={t} />),
    variants: (
      <VariantsPanel
        productId={productId}
        choices={choices}
        readOnly={readOnly}
        stockEditable={stockEditable}
        t={e}
      />
    ),
    photos: locked(<PhotosTab choices={choices} t={e} />),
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
      {readOnly ? (
        <FormAlert tone="info">
          {stockEditable ? e.stockOnly : e.readOnly}
        </FormAlert>
      ) : null}
      <SaveAlerts
        save={save}
        errors={[rootError, actions.error]}
        reloadLabel={e.actions.reload}
      />
      <Tabs
        label={e.tabs.label}
        value={editor.tab.tab}
        onChange={editor.tab.setTab}
        items={props.tabs.map((id) => ({
          id,
          label: e.tabs[id],
          // The hidden tabs start up one by one after the shown one, so the page answers sooner.
          content:
            id === editor.tab.first ? (
              panels[id]
            ) : (
              <Suspense>{panels[id]}</Suspense>
            ),
        }))}
      />
      <EditorFooter
        isNew={!productId}
        canSave={!readOnly || stockEditable}
        can={can}
        deletable={deletable}
        editor={editor}
        t={t}
      />
      <EditorDialogs name={name} guard={editor.guard} actions={actions} t={t} />
    </Form>
  );
}

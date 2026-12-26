"use client";

import type { FieldValues } from "react-hook-form";

import { EditorDraft } from "./EditorDraft";
import { SaveBar } from "@/components/shared/admin/SaveBar";
import { Form, FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import type { EditorFormProps } from "@/types/components/shared/admin-editor";

// The frame of an editor: messages, the fields, the save bar. Locked for roles that may only view.
export function EditorForm<V extends FieldValues>({
  editor,
  isNew = false,
  again = false,
  canSave,
  info,
  draft,
  ui,
  children,
}: EditorFormProps<V>) {
  const t = ui.editor;
  const root = editor.form.formState.errors.root?.message;
  const notice = canSave ? info : t.readOnly;
  return (
    <Form
      form={editor.form}
      onSubmit={editor.onSubmit}
      className="flex flex-col gap-4"
    >
      {notice ? <FormAlert tone="info">{notice}</FormAlert> : null}
      {editor.stale ? (
        <div className="flex flex-wrap items-center gap-3">
          <FormAlert tone="error">{t.stale}</FormAlert>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={editor.reload}
          >
            {t.reload}
          </Button>
        </div>
      ) : null}
      {draft && canSave ? <EditorDraft {...draft} t={t.draft} /> : null}
      {root ? <FormAlert tone="error">{root}</FormAlert> : null}
      <fieldset disabled={!canSave} className="flex min-w-0 flex-col gap-6">
        {children}
      </fieldset>
      {canSave ? (
        <SaveBar
          always={isNew}
          dirty={editor.dirty}
          saving={editor.saving}
          saved={editor.notice}
          save={isNew ? t.create : t.save}
          savingLabel={t.saving}
          next={isNew && again ? t.saveNext : undefined}
          onDiscard={editor.discard}
          t={ui.saveBar}
        />
      ) : null}
    </Form>
  );
}

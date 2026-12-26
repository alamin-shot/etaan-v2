import { EditorActions } from "@/components/pages/admin-product-editor/editor/EditorActions";
import { SaveBar } from "@/components/shared/admin/SaveBar";
import type { EditorFooterProps } from "@/types/components/pages/admin-product-editor";

// Under the tabs: what can be done with the saved product, and the save bar.
export function EditorFooter({
  isNew,
  canSave,
  can,
  deletable,
  editor,
  t,
}: EditorFooterProps) {
  const { actions: label } = t.productEditor;
  return (
    <>
      {isNew ? null : (
        <EditorActions
          can={can}
          deletable={deletable}
          dirty={editor.dirty}
          actions={editor.actions}
          t={t.productEditor}
        />
      )}
      {canSave ? (
        <SaveBar
          always={isNew}
          dirty={editor.dirty}
          saving={editor.saving}
          saved={editor.save.notice}
          save={isNew ? label.create : label.save}
          savingLabel={label.saving}
          next={isNew ? t.editor.saveNext : undefined}
          onDiscard={editor.discard}
          t={t.saveBar}
        />
      ) : null}
    </>
  );
}

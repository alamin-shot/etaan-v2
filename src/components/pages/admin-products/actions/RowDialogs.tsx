import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { fill } from "@/lib/text/fill";
import type { RowActionsMenuProps } from "@/types/components/pages/admin-products";

// "Archive this product?" and "Delete this draft?" for one row.
export function RowDialogs({ actions, t }: RowActionsMenuProps) {
  const name = { name: actions.menu.row?.name ?? "" };
  const text = t.products.rowActions;
  const editor = t.productEditor;
  const shared = {
    closeLabel: t.confirm.cancel,
    onConfirm: actions.confirm,
    onCancel: actions.closeDialog,
    pending: actions.pending,
    t: t.confirm,
  };
  return (
    <>
      <ConfirmDialog
        {...shared}
        open={actions.dialog === "archive"}
        title={text.archiveTitle}
        message={fill(text.archiveMessage, name)}
        confirmLabel={text.archive}
        pendingLabel={t.products.confirm.saving}
      />
      <ConfirmDialog
        {...shared}
        open={actions.dialog === "delete"}
        title={editor.confirmDelete.title}
        message={fill(editor.confirmDelete.message, name)}
        confirmLabel={text.delete}
        pendingLabel={editor.actions.deleting}
      />
    </>
  );
}

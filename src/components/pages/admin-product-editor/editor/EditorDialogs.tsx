import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { fill } from "@/lib/text/fill";
import type { EditorDialogsProps } from "@/types/components/pages/admin-product-editor";

// "Leave without saving?" (links and Back) and the delete confirm.
export function EditorDialogs({ name, guard, actions, t }: EditorDialogsProps) {
  const e = t.productEditor;
  return (
    <>
      <ConfirmDialog
        open={guard.open}
        title={e.leave.title}
        message={e.leave.message}
        confirmLabel={e.leave.leave}
        closeLabel={e.leave.stay}
        onConfirm={guard.leave}
        onCancel={guard.stay}
        t={t.confirm}
      />
      <ConfirmDialog
        open={actions.deleteOpen}
        title={e.confirmDelete.title}
        message={fill(e.confirmDelete.message, { name })}
        confirmLabel={e.actions.delete}
        closeLabel={t.confirm.cancel}
        onConfirm={actions.confirmDelete}
        onCancel={actions.cancelDelete}
        pending={actions.deleting}
        pendingLabel={e.actions.deleting}
        t={t.confirm}
      />
    </>
  );
}

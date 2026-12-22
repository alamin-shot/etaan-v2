import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { fill } from "@/lib/text/fill";
import type { DeleteCategoryDialogProps } from "@/types/components/pages/admin-categories";

// "Delete this category?" (only empty ones offer it).
export function DeleteCategoryDialog({
  name,
  actions,
  t,
}: DeleteCategoryDialogProps) {
  const text = t.categories.confirmDelete;
  return (
    <ConfirmDialog
      open={actions.deleteOpen}
      title={text.title}
      message={fill(text.message, { name })}
      confirmLabel={text.confirm}
      closeLabel={t.confirm.cancel}
      onConfirm={actions.confirmDelete}
      onCancel={actions.cancelDelete}
      pending={actions.deleting}
      pendingLabel={text.deleting}
      t={t.confirm}
    />
  );
}

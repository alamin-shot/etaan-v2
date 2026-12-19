"use client";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useCategoryRow } from "@/hooks/admin/categories/use-category-row";
import { fill } from "@/lib/text/fill";
import type { CategoryRowActionsProps } from "@/types/components/pages/admin-categories";

// Move up / down within its group and delete (empty only, after a confirm), L3.
export function CategoryRowActions({ row, can, t }: CategoryRowActionsProps) {
  const c = t.categories;
  const actions = useCategoryRow(row.id, c);
  const name = { name: row.name };
  return (
    <div className="flex items-center gap-1">
      {can.edit ? (
        <>
          <IconButton
            icon={<Icon name="chevron-up" />}
            variant="ghost"
            size="sm"
            label={fill(c.moveUp, name)}
            disabled={actions.moving}
            onClick={() => actions.move("up")}
          />
          <IconButton
            icon={<Icon name="chevron-down" />}
            variant="ghost"
            size="sm"
            label={fill(c.moveDown, name)}
            disabled={actions.moving}
            onClick={() => actions.move("down")}
          />
        </>
      ) : null}
      {can.delete && row.deletable ? (
        <IconButton
          icon={<Icon name="trash" />}
          variant="ghost"
          size="sm"
          label={fill(c.delete, name)}
          onClick={actions.askDelete}
        />
      ) : null}
      {actions.error ? (
        <p role="alert" className="text-sm text-danger">
          {actions.error}
        </p>
      ) : null}
      <ConfirmDialog
        open={actions.deleteOpen}
        title={c.confirmDelete.title}
        message={fill(c.confirmDelete.message, name)}
        confirmLabel={c.confirmDelete.confirm}
        closeLabel={t.confirm.cancel}
        onConfirm={actions.confirmDelete}
        onCancel={actions.cancelDelete}
        pending={actions.deleting}
        pendingLabel={c.confirmDelete.deleting}
        t={t.confirm}
      />
    </div>
  );
}

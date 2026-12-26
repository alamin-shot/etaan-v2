"use client";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { ConfirmActionProps } from "@/types/components/shared/admin-dialog";

// A button that asks once, then does one thing (end a sale, send an invitation again).
export function ConfirmAction({
  label,
  title,
  message,
  confirmLabel = label,
  variant = "outline",
  size = "sm",
  work,
  onDone,
  problems,
  ui,
}: ConfirmActionProps) {
  const dialog = useDisclosure();
  const action = useAdminAction({ problems, ui });
  const done = () => {
    dialog.onClose();
    onDone?.();
  };
  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={() => {
          action.clear();
          dialog.onOpen();
        }}
      >
        {label}
      </Button>
      <ConfirmDialog
        open={dialog.open}
        title={title}
        message={
          <div className="flex flex-col gap-4">
            <p>{message}</p>
            {action.error ? (
              <FormAlert tone="error">{action.error}</FormAlert>
            ) : null}
          </div>
        }
        confirmLabel={confirmLabel}
        closeLabel={ui.confirm.cancel}
        onConfirm={() => action.run(work, done)}
        onCancel={dialog.onClose}
        pending={action.pending}
        pendingLabel={ui.editor.saving}
        t={ui.confirm}
      />
    </>
  );
}

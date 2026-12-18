"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useConfirmText } from "@/hooks/common/use-confirm-text";
import { fill } from "@/lib/text/fill";
import type { ConfirmDialogProps } from "@/types/components/shared/confirm-dialog";

// One confirm step for risky actions (plan 07 §4): delete, archive, bulk changes. With
// `requireText` the confirm button waits until that word is typed.
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  closeLabel,
  onConfirm,
  onCancel,
  t,
  requireText,
  pending = false,
  pendingLabel,
}: ConfirmDialogProps) {
  const confirm = useConfirmText(open, requireText);
  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      closeLabel={closeLabel}
      footer={
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={onCancel}>
            {t.cancel}
          </Button>
          <Button
            variant="danger"
            loading={pending}
            loadingLabel={pendingLabel}
            disabled={!confirm.allowed}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4 text-sm">
        <div>{message}</div>
        {requireText ? (
          <Input
            label={fill(t.typeToConfirm, { word: requireText })}
            value={confirm.typed}
            onChange={(event) => confirm.setTyped(event.target.value)}
            autoComplete="off"
          />
        ) : null}
      </div>
    </Modal>
  );
}

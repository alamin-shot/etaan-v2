"use client";

import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { fill } from "@/lib/text/fill";
import type { BinConfirmProps } from "@/types/components/shared/admin-items";

// Before several things go into the bin at once.
export function BinConfirm({ confirm, count, pending, t }: BinConfirmProps) {
  return (
    <ConfirmDialog
      open={confirm.open}
      title={fill(t.confirmTitle, { count: String(count) })}
      message={t.confirmMessage}
      confirmLabel={t.actions.delete}
      closeLabel={t.cancel}
      onConfirm={confirm.accept}
      onCancel={confirm.cancel}
      pending={pending}
      pendingLabel={t.working}
      t={{ cancel: t.cancel, typeToConfirm: "" }}
    />
  );
}

import { CancelDialog } from "./CancelDialog";
import { ShipDialog } from "./ShipDialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import type { OrderDialogsProps } from "@/types/components/pages/admin-order";

const PLAIN = ["delivered", "delivery_failed", "returned"] as const;

// One dialog per step that asks first: ship and cancel have a form, the others only a confirm.
export function OrderDialogs(props: OrderDialogsProps) {
  const { actions, t } = props;
  return (
    <>
      <ShipDialog {...props} />
      <CancelDialog {...props} />
      {PLAIN.map((to) => (
        <ConfirmDialog
          key={to}
          open={actions.dialog === to}
          title={t.order.actions[to]}
          message={t.order.confirm[to]}
          confirmLabel={t.order.actions[to]}
          closeLabel={t.confirm.cancel}
          onConfirm={() => actions.move({ to })}
          onCancel={actions.close}
          pending={actions.pending}
          pendingLabel={t.order.actions.saving}
          t={t.confirm}
        />
      ))}
    </>
  );
}

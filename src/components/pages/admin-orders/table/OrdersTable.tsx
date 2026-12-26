"use client";

import dynamic from "next/dynamic";

import { TableNotice } from "./TableNotice";
import { orderColumns } from "@/components/shared/admin/orders/order-columns";
import { OrderRowCard } from "@/components/shared/admin/orders/OrderRowCard";
import { peekColumn } from "@/components/shared/admin/side-panel/peek-column";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { DataTable } from "@/components/shared/admin/data-table";
import { BulkActionBar } from "@/components/shared/admin/list/BulkActionBar";
import { useOrdersTable } from "@/hooks/admin/orders/use-orders-table";
import type {
  OrdersTableProps,
  OrderTableRow,
} from "@/types/components/pages/admin-orders";

const BulkShipDialog = dynamic(
  () => import("./BulkShipDialog").then((module) => module.BulkShipDialog),
  { ssr: false },
);

// The orders table leaf: rows come from the server. Ticked orders can take their next step, be
// printed or, by Owner and Admin, be marked as settled.
export function OrdersTable(props: OrdersTableProps) {
  const { rows, desk, t } = props;
  const { selection, ticked, bulk, actions, settle, notice } =
    useOrdersTable(props);
  const text = t.orders.settle;
  return (
    <div className="flex flex-col gap-3">
      <TableNotice notice={notice} />
      <DataTable
        caption={t.orders.heading}
        rows={rows}
        columns={[
          ...orderColumns(t),
          peekColumn<OrderTableRow>(props.peek, ({ id, number: name }) => ({
            id,
            name,
          })),
        ]}
        rowId={(row) => row.id}
        rowName={(row) => row.number}
        card={(row) => <OrderRowCard row={row} t={t} />}
        t={t.list}
        selection={
          actions.length
            ? {
                selected: selection.selected,
                onToggle: selection.toggle,
                onToggleAll: selection.toggleAll,
              }
            : undefined
        }
      />
      <BulkActionBar
        count={selection.count}
        actions={actions}
        onClear={selection.clear}
        t={t.list}
      />
      {desk && bulk.shipping ? (
        <BulkShipDialog
          {...desk}
          orders={ticked}
          pending={bulk.pending}
          onShip={bulk.run}
          onClose={bulk.close}
        />
      ) : null}
      <ConfirmDialog
        open={settle.open}
        title={text.title}
        message={text.message}
        confirmLabel={text.action}
        closeLabel={t.confirm.cancel}
        onConfirm={settle.confirm}
        onCancel={settle.cancel}
        pending={settle.pending}
        pendingLabel={t.order.actions.saving}
        t={t.confirm}
      />
    </div>
  );
}

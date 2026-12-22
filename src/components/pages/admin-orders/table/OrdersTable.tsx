"use client";

import { orderColumns } from "./order-columns";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { DataTable } from "@/components/shared/admin/data-table";
import { BulkActionBar } from "@/components/shared/admin/list/BulkActionBar";
import { useOrdersTable } from "@/hooks/admin/orders/use-orders-table";
import { cn } from "@/lib/cn";
import type { OrdersTableProps } from "@/types/components/pages/admin-orders";

// The orders table leaf: rows come from the server; Owner and Admin can tick orders and mark them
// as settled.
export function OrdersTable({ rows, t }: OrdersTableProps) {
  const { selection, settle, notice } = useOrdersTable(t.orders);
  const text = t.orders.settle;
  return (
    <div className="flex flex-col gap-3">
      {notice ? (
        <p
          role={notice.kind === "error" ? "alert" : "status"}
          className={cn(
            "text-sm",
            notice.kind === "error" ? "text-danger" : "text-success",
          )}
        >
          {notice.text}
        </p>
      ) : null}
      <DataTable
        caption={t.orders.heading}
        rows={rows}
        columns={orderColumns(t)}
        rowId={(row) => row.id}
        rowName={(row) => row.number}
        t={t.list}
        selection={
          settle.allowed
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
        actions={[{ id: "settle", label: text.action, onSelect: settle.ask }]}
        onClear={selection.clear}
        t={t.list}
      />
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

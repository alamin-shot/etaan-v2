import { ReturnCard } from "./ReturnCard";
import { ReturnLink } from "./ReturnLink";
import { ShortTime } from "@/components/shared/admin";
import { AdminList } from "@/components/shared/admin/list";
import { ReturnStatus } from "@/components/shared/admin/returns/ReturnStatus";
import { returnsHref } from "@/lib/admin/returns/returns-href";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { staffTime } from "@/lib/date/staff-time";
import type { ReturnsTableProps } from "@/types/components/pages/admin-return";

// One row per case, all on the server.
export function ReturnsTable(props: ReturnsTableProps) {
  const { list, query, tools, admin, t } = props;
  const c = t.columns;
  return (
    <AdminList
      caption={t.heading}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => row.number}
      columns={[
        {
          id: "number",
          header: c.number,
          cell: (row) => <ReturnLink row={row} />,
        },
        { id: "order", header: c.order, cell: (row) => row.orderNumber },
        {
          id: "customer",
          header: c.customer,
          cell: (row) => (
            <div className="flex min-w-32 flex-col">
              <span>{row.customer.name}</span>
              <span className="text-xs text-fg-muted">
                {toLocalPhone(row.customer.phone)}
              </span>
            </div>
          ),
        },
        { id: "kind", header: c.kind, cell: (row) => t.kind[row.kind] },
        {
          id: "items",
          header: c.items,
          align: "end",
          cell: (row) => <span className="tabular-nums">{row.itemCount}</span>,
        },
        {
          id: "status",
          header: c.status,
          cell: (row) => <ReturnStatus status={row.status} t={t} />,
        },
        {
          id: "created",
          header: c.created,
          cell: (row) => (
            <ShortTime time={staffTime(row.createdAt, admin.today)} />
          ),
        },
      ]}
      card={(row) => <ReturnCard row={row} admin={admin} t={t} />}
      pages={{ ...list, hrefFor: (n) => returnsHref(query, n) }}
      tools={tools}
      t={admin.list}
    />
  );
}

import { CustomerCard } from "./CustomerCard";
import { CustomerName } from "./CustomerName";
import { ShortTime } from "@/components/shared/admin";
import { AdminList } from "@/components/shared/admin/list";
import { cn } from "@/lib/cn";
import { peekColumn } from "@/components/shared/admin/side-panel/peek-column";
import { customersHref } from "@/lib/admin/customers/customers-href";
import { staffTime } from "@/lib/date/staff-time";
import { formatMoney } from "@/lib/money/format-money";
import type { CustomerRow } from "@/types/api/admin/customers";
import type { CustomersTableProps } from "@/types/components/pages/admin-customer";

// One row per phone number, all on the server.
export function CustomersTable(props: CustomersTableProps) {
  const { list, query, tools, admin, t } = props;
  const c = t.columns;
  return (
    <AdminList
      caption={t.heading}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => row.name}
      columns={[
        {
          id: "name",
          header: c.name,
          cell: (row) => <CustomerName row={row} t={t} />,
        },
        {
          id: "orders",
          header: c.orders,
          align: "end",
          cell: (row) => <span className="tabular-nums">{row.orders}</span>,
        },
        {
          id: "spent",
          header: c.spent,
          align: "end",
          cell: (row) => (
            <span className="font-semibold tabular-nums">
              {formatMoney(row.spent.amount)}
            </span>
          ),
        },
        {
          id: "refused",
          header: c.refused,
          align: "end",
          cell: (row) => (
            <span
              className={cn(
                "tabular-nums",
                row.refused > 0 && "font-medium text-danger",
              )}
            >
              {row.refused}
            </span>
          ),
        },
        {
          id: "lastOrder",
          header: c.last,
          cell: ({ lastOrderAt }) =>
            lastOrderAt ? (
              <ShortTime time={staffTime(lastOrderAt, admin.today)} />
            ) : (
              t.noOrders
            ),
        },
        peekColumn<CustomerRow>(props.peek, (row) => row),
      ]}
      card={(row) => <CustomerCard row={row} t={t} admin={admin} />}
      pages={{ ...list, hrefFor: (n) => customersHref(query, n) }}
      tools={tools}
      t={admin.list}
    />
  );
}

import { PrintInvoice } from "./PrintInvoice";
import { Amount, RowLink, ShortTime } from "@/components/shared/admin";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import { invoicesHref } from "@/lib/admin/billing/billing-href";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { staffTime } from "@/lib/date/staff-time";
import type { InvoicesTableProps } from "@/types/components/pages/admin-billing";

// One row per invoice; "Print" opens it in its own tab.
export function InvoicesTable(props: InvoicesTableProps) {
  const { list, query, tools, canPrint, admin, t } = props;
  const i = t.invoices;
  return (
    <AdminList
      caption={t.tabs.invoices}
      rows={list.items}
      rowId={(row) => row.number}
      rowName={(row) => row.number}
      columns={[
        {
          id: "number",
          header: i.number,
          cell: (row) => <span className="font-semibold">{row.number}</span>,
        },
        {
          id: "issuedAt",
          header: i.date,
          cell: (row) => (
            <ShortTime time={staffTime(row.issuedAt, admin.today)} />
          ),
        },
        {
          id: "order",
          header: i.order,
          cell: ({ order }) => (
            <RowLink href={orderHref(order.id)}>{order.number}</RowLink>
          ),
        },
        { id: "customer", header: i.customer, cell: (row) => row.customer },
        {
          id: "vat",
          header: i.vat,
          align: "end",
          cell: ({ vat }) => (vat ? <Amount money={vat} /> : i.noVat),
        },
        {
          id: "total",
          header: i.total,
          align: "end",
          cell: (row) => <Amount money={row.total} />,
        },
        ...(canPrint
          ? [
              {
                id: "print",
                header: i.print,
                cell: (row: InvoicesTableProps["list"]["items"][number]) => (
                  <PrintInvoice row={row} t={i} />
                ),
              },
            ]
          : []),
      ]}
      card={(row) => (
        <RowCard
          title={<span className="font-semibold">{row.number}</span>}
          side={<Amount money={row.total} />}
          details={[row.order.number, row.customer]}
        >
          {canPrint ? <PrintInvoice row={row} t={i} /> : null}
        </RowCard>
      )}
      pages={{ ...list, hrefFor: (n) => invoicesHref(query, n) }}
      tools={tools}
      t={admin.list}
    />
  );
}

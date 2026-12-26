import { UnfinishedActions } from "./UnfinishedActions";
import { UnfinishedItems } from "./UnfinishedItems";
import { UnfinishedStatus } from "./UnfinishedStatus";
import { Amount, ShortTime } from "@/components/shared/admin";
import { ContactButtons } from "@/components/shared/admin/contact";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import { unfinishedHref } from "@/lib/admin/delivery/delivery-href";
import { staffTime } from "@/lib/date/staff-time";
import type { Unfinished } from "@/types/api/admin/delivery";
import type { UnfinishedTableProps } from "@/types/components/pages/admin-delivery";

// One row per checkout: who, what, how much, and what came of the call.
export function UnfinishedTable({ list, query, ...row }: UnfinishedTableProps) {
  const { admin, t } = row;
  const u = t.unfinished;
  const time = ({ at }: Unfinished) => (
    <ShortTime time={staffTime(at, admin.today)} />
  );
  const contact = ({ address: { name, phone } }: Unfinished) => (
    <div className="flex flex-col gap-2">
      <span className="font-semibold">{name}</span>
      <ContactButtons name={name} phone={phone} t={admin.contactButtons} />
    </div>
  );
  return (
    <AdminList
      caption={u.heading}
      rows={list.items}
      rowId={(one) => one.id}
      rowName={(one) => one.address.name}
      columns={[
        { id: "customer", header: u.customer, cell: contact },
        {
          id: "items",
          header: u.items,
          cell: (one) => <UnfinishedItems lines={one.lines} />,
        },
        {
          id: "total",
          header: u.total,
          align: "end",
          cell: (one) => <Amount money={one.total} />,
        },
        { id: "at", header: u.at, cell: time },
        {
          id: "result",
          header: u.result,
          cell: (one) => <UnfinishedStatus row={one} t={t} />,
        },
        {
          id: "actions",
          header: u.actions,
          cell: (one) => <UnfinishedActions row={one} {...row} />,
        },
      ]}
      card={(one) => (
        <RowCard
          title={contact(one)}
          side={<UnfinishedStatus row={one} t={t} />}
          details={[<Amount key="total" money={one.total} />, time(one)]}
        >
          <UnfinishedItems lines={one.lines} />
          <UnfinishedActions row={one} {...row} />
        </RowCard>
      )}
      pages={{ ...list, hrefFor: (n) => unfinishedHref(query, n) }}
      t={admin.list}
    />
  );
}

import { CourierForm } from "./CourierForm";
import { CourierStatus } from "./CourierStatus";
import { AdminList, ListEmpty, RowCard } from "@/components/shared/admin/list";
import { uiText } from "@/lib/admin/ui-text";
import { formatMoney } from "@/lib/money/format-money";
import type { Courier } from "@/types/api/admin/delivery";
import type { CouriersTableProps } from "@/types/components/pages/admin-delivery";

// One row per courier.
export function CouriersTable(props: CouriersTableProps) {
  const { rows, canEdit, tools, admin, t } = props;
  const c = t.couriers;
  const edit = (row: Courier) => (
    <CourierForm key={row.version} courier={row} t={t} ui={uiText(admin)} />
  );
  return (
    <AdminList
      caption={t.tabs.couriers}
      rows={rows}
      rowId={(row) => row.id}
      rowName={(row) => row.name}
      columns={[
        {
          id: "name",
          header: c.name,
          cell: (row) => <span className="font-semibold">{row.name}</span>,
        },
        { id: "phone", header: c.phone, cell: (row) => row.phone },
        {
          id: "inside",
          header: c.inside,
          align: "end",
          cell: (row) => formatMoney(row.fees.inside_dhaka),
        },
        {
          id: "outside",
          header: c.outside,
          align: "end",
          cell: (row) => formatMoney(row.fees.outside_dhaka),
        },
        {
          id: "tracking",
          header: c.tracking,
          cell: (row) => (row.trackingLink ? c.yes : c.no),
        },
        {
          id: "status",
          header: c.status,
          cell: (row) => <CourierStatus active={row.active} t={t} />,
        },
        ...(canEdit ? [{ id: "edit", header: c.actions, cell: edit }] : []),
      ]}
      card={(row) => (
        <RowCard
          title={<span className="font-semibold">{row.name}</span>}
          side={<CourierStatus active={row.active} t={t} />}
          details={[
            row.phone,
            `${formatMoney(row.fees.inside_dhaka)} / ${formatMoney(row.fees.outside_dhaka)}`,
          ]}
        >
          {canEdit ? edit(row) : null}
        </RowCard>
      )}
      empty={<ListEmpty text={c.none} />}
      tools={tools}
      item={({ active }) => ({ active })}
      t={admin.list}
    />
  );
}

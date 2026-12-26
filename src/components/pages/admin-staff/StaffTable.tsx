import { StaffActions } from "./actions/StaffActions";
import { RoleCell } from "./RoleCell";
import { ShortTime } from "@/components/shared/admin";
import { AdminList, ListEmpty } from "@/components/shared/admin/list";
import { Badge } from "@/components/ui/badge";
import { STAFF_STATUS_BADGE } from "@/constants/admin/staff";
import { staffTime } from "@/lib/date/staff-time";
import type { StaffRow } from "@/types/api/admin/staff-accounts";
import type { StaffTableProps } from "@/types/components/pages/admin-staff";

// Everyone with an account, on the server; the row's buttons are client leaves.
export function StaffTable({ rows, admin, text }: StaffTableProps) {
  const { t } = text;
  const c = t.columns;
  const name = (row: StaffRow) => (
    <div className="flex min-w-0 flex-col">
      <span className="font-semibold break-words">{row.name}</span>
      <span className="text-xs break-all text-fg-muted">{row.email}</span>
    </div>
  );
  const status = (row: StaffRow) => (
    <Badge variant={STAFF_STATUS_BADGE[row.status]}>
      {t.status[row.status]}
    </Badge>
  );
  const last = (row: StaffRow) =>
    row.lastSignInAt ? (
      <ShortTime time={staffTime(row.lastSignInAt, admin.today)} />
    ) : (
      t.never
    );
  const actions = (row: StaffRow) => <StaffActions row={row} {...text} />;
  return (
    <AdminList
      caption={t.heading}
      rows={rows}
      rowId={(row) => row.id}
      rowName={(row) => row.name}
      columns={[
        { id: "name", header: c.name, cell: name },
        {
          id: "role",
          header: c.role,
          cell: (row) => <RoleCell row={row} names={admin.roles} />,
        },
        { id: "status", header: c.status, cell: status },
        {
          id: "twoStep",
          header: c.twoStep,
          cell: (row) => (row.twoStep ? t.on : t.off),
        },
        { id: "last", header: c.last, cell: last },
        { id: "actions", header: c.actions, cell: actions, align: "end" },
      ]}
      card={(row) => (
        <div className="flex flex-col gap-3">
          {name(row)}
          <div className="flex flex-wrap items-center gap-3">
            {status(row)}
            <RoleCell row={row} names={admin.roles} />
          </div>
          {actions(row)}
        </div>
      )}
      empty={<ListEmpty text={t.empty} />}
      t={admin.list}
    />
  );
}

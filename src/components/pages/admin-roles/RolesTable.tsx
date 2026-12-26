import { RowLink } from "@/components/shared/admin";
import { AdminList, ListEmpty, RowCard } from "@/components/shared/admin/list";
import { ItemMenu } from "@/components/shared/admin/list/tools/ItemMenu";
import { roleOption } from "@/lib/admin/roles/role-option";
import { roleHref } from "@/lib/admin/roles/roles-href";
import type { Role, RolesTableProps } from "@/types/admin/roles";

// Built-in roles can only be copied; own ones also go into the bin.
export function RolesTable({
  items,
  actions,
  text,
  admin,
  t,
}: RolesTableProps) {
  const c = t.columns;
  const name = (row: Role) => roleOption(row, admin.roles).label;
  const link = (row: Role) => (
    <RowLink href={roleHref(row.id)}>{name(row)}</RowLink>
  );
  const kind = ({ builtIn }: Role) => (builtIn ? t.builtIn : t.own);
  const menu = (row: Role) => (
    <ItemMenu
      kind="roles"
      row={{ id: row.id, name: name(row) }}
      actions={actions.filter((one) => one === "copy" || !row.builtIn)}
      t={text}
    />
  );
  return (
    <AdminList
      caption={t.heading}
      rows={items}
      rowId={(row) => row.id}
      rowName={name}
      columns={[
        { id: "name", header: c.name, cell: link },
        { id: "kind", header: c.kind, cell: kind },
        {
          id: "rights",
          header: c.rights,
          align: "end",
          cell: (row) => row.permissions.length,
        },
        {
          id: "staff",
          header: c.staff,
          align: "end",
          cell: (row) => row.staff,
        },
        { id: "menu", header: "", align: "end", cell: menu },
      ]}
      card={(row) => (
        <RowCard
          title={link(row)}
          side={menu(row)}
          details={[kind(row), `${c.staff}: ${row.staff}`]}
        />
      )}
      empty={<ListEmpty text={t.empty} />}
      t={admin.list}
    />
  );
}

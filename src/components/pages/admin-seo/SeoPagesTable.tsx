import { TableFrame } from "@/components/shared/admin/data-table/TableFrame";
import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { Button } from "@/components/ui/button";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { fill } from "@/lib/text/fill";
import type { SeoPagesTableProps } from "@/types/components/pages/admin-seo";

const head = "font-medium tracking-wide uppercase";

// Pages and categories with the search title each one uses.
export function SeoPagesTable({ rows, t }: SeoPagesTableProps) {
  const { columns } = t;
  return (
    <TableFrame caption={t.heading}>
      <thead className="bg-bg-subtle text-xs text-fg-muted">
        <tr>
          {[columns.page, columns.kind, columns.address, columns.title].map(
            (label) => (
              <th key={label} scope="col" className={head}>
                {label}
              </th>
            ),
          )}
          <th scope="col">
            <VisuallyHidden>{columns.actions}</VisuallyHidden>
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={`${row.kind}:${row.id}`}
            className="border-t border-border hover:bg-bg-subtle"
          >
            <th scope="row" className="font-semibold">
              {row.name}
            </th>
            <td className="text-fg-muted">{t.kinds[row.kind]}</td>
            <td className="text-fg-muted">{row.path}</td>
            <td className={row.title ? undefined : "text-fg-muted"}>
              {row.title ?? t.unknownText}
              {row.title === "" ? t.texts.auto : null}
            </td>
            <td className="text-right">
              <Button
                href={row.editHref}
                prefetch={false}
                variant="ghost"
                size="sm"
                iconLeft={<AdminIcon name="edit" size={16} />}
                aria-label={fill(t.editNamed, { name: row.name })}
              >
                {t.edit}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </TableFrame>
  );
}

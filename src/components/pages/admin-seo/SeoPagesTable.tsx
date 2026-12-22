import { TableFrame } from "@/components/shared/admin/data-table/TableFrame";
import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { Button } from "@/components/ui/button";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { pageSeoHref, seoPagePath } from "@/lib/admin/seo/page-seo-href";
import { fill } from "@/lib/text/fill";
import type { SeoPagesTableProps } from "@/types/components/pages/admin-seo";

const head = "font-medium tracking-wide uppercase";

// Home, the information pages and the size guide, with the search title each one uses.
export function SeoPagesTable({ items, t }: SeoPagesTableProps) {
  const { columns } = t;
  return (
    <TableFrame caption={t.heading}>
      <thead className="bg-bg-subtle text-xs text-fg-muted">
        <tr>
          {[columns.page, columns.address, columns.title].map((label) => (
            <th key={label} scope="col" className={head}>
              {label}
            </th>
          ))}
          <th scope="col">
            <VisuallyHidden>{columns.actions}</VisuallyHidden>
          </th>
        </tr>
      </thead>
      <tbody>
        {items.map((page) => {
          const name = t.names[page.id];
          return (
            <tr
              key={page.id}
              className="border-t border-border hover:bg-bg-subtle"
            >
              <th scope="row" className="font-semibold">
                {name}
              </th>
              <td className="text-fg-muted">{seoPagePath(page.id) || "/"}</td>
              <td className={page.title ? undefined : "text-fg-muted"}>
                {page.title || t.ownText}
              </td>
              <td className="text-right">
                <Button
                  href={pageSeoHref(page.id)}
                  variant="ghost"
                  size="sm"
                  iconLeft={<AdminIcon name="edit" size={16} />}
                  aria-label={fill(t.editNamed, { name })}
                >
                  {t.edit}
                </Button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </TableFrame>
  );
}

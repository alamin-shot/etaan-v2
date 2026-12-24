import { CategoryGroup } from "./CategoryGroup";
import { TableFrame } from "@/components/shared/admin/data-table/TableFrame";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import type { CategoriesTableProps } from "@/types/components/pages/admin-categories";

const head = "font-medium tracking-wide uppercase";

// The categories of one tab in tree order, in the look of the other admin tables.
export function CategoriesTable({
  caption,
  groups,
  can,
  t,
}: CategoriesTableProps) {
  const { columns } = t.categories;
  return (
    <TableFrame caption={caption}>
      <thead className="bg-bg-subtle text-xs text-fg-muted">
        <tr>
          {[columns.name, columns.kind].map((label) => (
            <th key={label} scope="col" className={head}>
              {label}
            </th>
          ))}
          <th scope="col" className={`${head} text-right`}>
            {columns.products}
          </th>
          <th scope="col" className={head}>
            {columns.menu}
          </th>
          <th scope="col">
            <VisuallyHidden>{columns.actions}</VisuallyHidden>
          </th>
        </tr>
      </thead>
      {groups.map((group) => (
        <CategoryGroup key={group.head.id} {...group} can={can} t={t} />
      ))}
    </TableFrame>
  );
}

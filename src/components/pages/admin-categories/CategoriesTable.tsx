import { CategoryTableRow } from "./CategoryTableRow";
import { TableFrame } from "@/components/shared/admin/data-table/TableFrame";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import type { CategoriesTableProps } from "@/types/components/pages/admin-categories";

const head = "font-medium tracking-wide uppercase";

// Every category in tree order, in the look of the other admin tables.
export function CategoriesTable({ items, can, t }: CategoriesTableProps) {
  const { columns, heading } = t.categories;
  return (
    <TableFrame caption={heading}>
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
      <tbody>
        {items.map((row) => (
          <CategoryTableRow key={row.id} row={row} can={can} t={t} />
        ))}
      </tbody>
    </TableFrame>
  );
}

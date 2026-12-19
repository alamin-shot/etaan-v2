import Link from "next/link";

import { CategoryRowActions } from "./CategoryRowActions";
import { cn } from "@/lib/cn";
import type { CategoriesTableProps } from "@/types/components/pages/admin-categories";

const cell = "border-b border-border p-2 text-start";
const INDENT = ["ps-2", "ps-6", "ps-10", "ps-14"] as const;

// Every category in tree order; the name is indented by depth and opens the editor.
export function CategoriesTable({ items, can, t }: CategoriesTableProps) {
  const c = t.categories;
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {[
              c.columns.name,
              c.columns.kind,
              c.columns.products,
              c.columns.menu,
            ].map((label) => (
              <th key={label} scope="col" className={cn(cell, "font-medium")}>
                {label}
              </th>
            ))}
            <th scope="col" className={cn(cell, "font-medium")}>
              <span className="sr-only">{c.columns.actions}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((row) => (
            <tr key={row.id}>
              <th
                scope="row"
                className={cn(
                  cell,
                  "font-normal",
                  INDENT[row.depth] ?? "ps-14",
                )}
              >
                <Link
                  href={`/admin/categories/${row.id}`}
                  className={cn(
                    "underline-offset-4 hover:underline",
                    row.depth < 2 && "font-semibold",
                  )}
                >
                  {row.name}
                </Link>
              </th>
              <td className={cell}>{c.kinds[row.kind]}</td>
              <td className={cell}>{row.productCount}</td>
              <td className={cell}>
                {row.scope === "full" ? (row.hidden ? c.hidden : c.shown) : "—"}
              </td>
              <td className={cell}>
                {row.scope === "full" ? (
                  <CategoryRowActions row={row} can={can} t={t} />
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

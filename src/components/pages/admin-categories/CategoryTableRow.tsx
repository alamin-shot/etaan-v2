import Link from "next/link";

import { CategoryRowActions } from "./CategoryRowActions";
import { MenuBadge } from "@/components/shared/admin/list/MenuBadge";
import { cn } from "@/lib/cn";
import type { CategoryRowProps } from "@/types/components/pages/admin-categories";

const INDENT = ["ps-0", "ps-5", "ps-10", "ps-15"] as const;

// One category: the name is indented by depth and opens the editor; audiences stand out.
export function CategoryTableRow({ row, can, t }: CategoryRowProps) {
  const c = t.categories;
  const full = row.scope === "full";
  return (
    <tr
      className={cn(
        "border-t border-border transition-colors duration-(--duration-fast) hover:bg-bg-subtle",
        row.depth === 0 && "bg-bg-subtle",
      )}
    >
      <th scope="row" className="min-w-48 font-normal">
        <div className={INDENT[row.depth] ?? "ps-15"}>
          <Link
            href={`/admin/categories/${row.id}`}
            className={cn(
              "underline-offset-4 hover:underline focus-visible:underline",
              row.depth < 2 && "font-semibold",
            )}
          >
            {row.name}
          </Link>
        </div>
      </th>
      <td className="text-fg-muted">{c.kinds[row.kind]}</td>
      <td className="text-right tabular-nums">{row.productCount}</td>
      <td>{full ? <MenuBadge hidden={row.hidden} t={c} /> : null}</td>
      <td>{full ? <CategoryRowActions row={row} can={can} t={t} /> : null}</td>
    </tr>
  );
}

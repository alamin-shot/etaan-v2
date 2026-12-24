import Link from "next/link";

import { CategoryRowActions } from "./CategoryRowActions";
import { MenuBadge } from "@/components/shared/admin/list/MenuBadge";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/text/fill";
import type { CategoryRowProps } from "@/types/components/pages/admin-categories";

// Depth 1 lines up with a folding group's name, which stands after its arrow.
const INDENT = ["ps-0", "ps-10", "ps-15", "ps-20"] as const;

// One category: the name is indented by depth and opens the editor; audiences stand out.
export function CategoryTableRow({ row, can, t, fold }: CategoryRowProps) {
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
        <div
          className={cn(
            "flex items-center gap-1",
            fold ? "ps-0" : (INDENT[row.depth] ?? "ps-20"),
          )}
        >
          {fold ? (
            <IconButton
              icon={
                <Icon name={fold.open ? "chevron-down" : "chevron-right"} />
              }
              variant="ghost"
              size="sm"
              label={fill(c.fold, { name: row.name })}
              aria-expanded={fold.open}
              onClick={fold.onToggle}
            />
          ) : null}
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

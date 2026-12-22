import Link from "next/link";

import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { cn } from "@/lib/cn";
import { isCurrentSection } from "@/lib/admin/is-current-section";
import type { AdminNavListProps } from "@/types/components/layout/admin";

const link =
  "flex min-h-11 items-center gap-3 rounded-control border-s-2 border-transparent px-3 text-sm font-medium text-fg-muted " +
  "transition-colors duration-(--duration-fast) hover:bg-bg-subtle hover:text-fg " +
  "aria-[current=page]:border-accent aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent";

// The console's page links; in the collapsed rail only the icons show (names stay for SR).
export function AdminNavList({
  t,
  items,
  badges,
  pathname,
  collapsed,
  onNavigate,
}: AdminNavListProps) {
  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={item.href}
            onClick={onNavigate}
            aria-current={isCurrentSection(item, pathname) ? "page" : undefined}
            title={collapsed ? t.nav[item.id] : undefined}
            className={cn(link, collapsed && "justify-center px-0")}
          >
            <AdminIcon name={item.icon} size={20} />
            <span className={cn(collapsed && "sr-only")}>{t.nav[item.id]}</span>
            {badges?.[item.id] ? (
              <span className={cn("ms-auto", collapsed && "sr-only")}>
                {badges[item.id]}
              </span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

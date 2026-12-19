import Link from "next/link";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { AdminNavListProps } from "@/types/components/layout/admin";

// The console's page links; in the collapsed rail only the icons show (names stay for SR).
export function AdminNavList({
  t,
  items,
  pathname,
  collapsed,
  onNavigate,
}: AdminNavListProps) {
  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => {
        const current =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(`${item.href}/`)) ||
          pathname === `/admin${item.href === "/" ? "" : item.href}`;
        return (
          <li key={item.id}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={current ? "page" : undefined}
              title={collapsed ? t.nav[item.id] : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm hover:bg-bg-subtle",
                current && "bg-bg-subtle font-semibold",
                collapsed && "justify-center",
              )}
            >
              <Icon name={item.icon} size={20} />
              <span className={cn(collapsed && "sr-only")}>
                {t.nav[item.id]}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

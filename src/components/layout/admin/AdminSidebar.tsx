"use client";

import { AdminNavList } from "./AdminNavList";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useAdminNav } from "@/hooks/admin/shell/use-admin-nav";
import { cn } from "@/lib/cn";
import type { AdminNavProps } from "@/types/components/layout/admin";

// Desktop sidebar (plan 16 §7): 240 px, or a 64 px icon rail when collapsed (remembered).
export function AdminSidebar({ t, items }: AdminNavProps) {
  const { collapsed, pathname, toggleCollapsed } = useAdminNav();
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0 flex-col gap-4 border-r border-border p-3 lg:flex",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <nav aria-label={t.shell.mainNav} className="flex-1">
        <AdminNavList
          t={t}
          items={items}
          pathname={pathname}
          collapsed={collapsed}
        />
      </nav>
      <IconButton
        label={collapsed ? t.shell.expandNav : t.shell.collapseNav}
        variant="ghost"
        aria-expanded={!collapsed}
        onClick={toggleCollapsed}
        icon={<Icon name={collapsed ? "chevron-right" : "chevron-left"} />}
      />
    </aside>
  );
}

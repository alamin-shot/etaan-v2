"use client";

import { AdminBrand } from "./AdminBrand";
import { AdminNavList } from "./AdminNavList";
import { AdminSidebarUser } from "./AdminSidebarUser";
import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { IconButton } from "@/components/ui/icon-button";
import { useAdminNav } from "@/hooks/admin/shell/use-admin-nav";
import { cn } from "@/lib/cn";
import type { AdminNavProps } from "@/types/components/layout/admin";

// Desktop sidebar (plan 20): 256 px, or a 64 px icon rail when collapsed (remembered).
export function AdminSidebar({ t, items, badges }: AdminNavProps) {
  const { collapsed, pathname, toggleCollapsed } = useAdminNav();
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh shrink-0 flex-col border-e border-border bg-sidebar lg:flex",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div
        className={cn(
          "flex h-14 shrink-0 items-center border-b border-border",
          collapsed ? "justify-center" : "justify-between ps-4 pe-2",
        )}
      >
        {collapsed ? null : <AdminBrand t={t} />}
        <IconButton
          label={collapsed ? t.shell.expandNav : t.shell.collapseNav}
          aria-expanded={!collapsed}
          onClick={toggleCollapsed}
          className="text-fg-muted"
          icon={<AdminIcon name={collapsed ? "panel-open" : "panel-close"} />}
        />
      </div>
      <nav
        aria-label={t.shell.mainNav}
        className="flex-1 overflow-y-auto px-3 py-4"
      >
        {collapsed ? null : (
          <p className="px-3 pb-2 text-2xs font-medium tracking-widest text-fg-muted uppercase">
            {t.shell.mainMenu}
          </p>
        )}
        <AdminNavList
          t={t}
          items={items}
          badges={badges}
          pathname={pathname}
          collapsed={collapsed}
        />
      </nav>
      <AdminSidebarUser t={t} collapsed={collapsed} />
    </aside>
  );
}

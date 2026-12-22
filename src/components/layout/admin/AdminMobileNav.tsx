"use client";

import { AdminNavList } from "./AdminNavList";
import { Drawer } from "@/components/ui/drawer";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useAdminNav } from "@/hooks/admin/shell/use-admin-nav";
import type { AdminNavProps } from "@/types/components/layout/admin";

// Below 1024 px the sidebar is a Drawer opened from the top bar (plan 16 §7).
export function AdminMobileNav({ t, items, badges }: AdminNavProps) {
  const { open, pathname, openNav, closeNav } = useAdminNav();
  return (
    <>
      <IconButton
        label={t.shell.openNav}
        variant="ghost"
        onClick={openNav}
        className="lg:hidden"
        icon={<Icon name="menu" />}
      />
      <Drawer
        open={open}
        onClose={closeNav}
        title={t.shell.mainNav}
        closeLabel={t.shell.closeNav}
        side="left"
      >
        <nav aria-label={t.shell.mainNav}>
          <AdminNavList
            t={t}
            items={items}
            badges={badges}
            pathname={pathname}
            collapsed={false}
            onNavigate={closeNav}
          />
        </nav>
      </Drawer>
    </>
  );
}

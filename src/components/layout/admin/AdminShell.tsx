import { AdminSessionWatcher } from "./AdminSessionWatcher";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { OrdersToConfirm } from "./OrdersToConfirm";
import { SkipLink } from "@/components/layout/skip-link";
import { CommandPalette } from "@/components/shared/admin/CommandPalette";
import { IdleWarning } from "@/components/shared/admin/IdleWarning";
import { ADMIN_NAV } from "@/config/admin/nav";
import { AdminSessionProvider } from "@/store/provider/AdminSessionProvider";
import type { AdminShellProps } from "@/types/components/layout/admin";

// The console frame (plan 20, D-272): sidebar, top bar, content; the palette, idle warning and
// tab watcher are small client leaves. Links show only to roles that may open them (D-149).
export function AdminShell({
  staff,
  t,
  closeLabel,
  children,
}: AdminShellProps) {
  const items = ADMIN_NAV.filter((item) =>
    staff.permissions.includes(item.permission),
  );
  const badges = staff.permissions.includes("orders.view")
    ? { orders: <OrdersToConfirm t={t} /> }
    : undefined;
  return (
    <AdminSessionProvider init={staff}>
      <SkipLink />
      <div className="flex min-h-dvh">
        <AdminSidebar t={t} items={items} badges={badges} />
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminTopbar t={t} items={items} badges={badges} />
          <main
            id="main"
            tabIndex={-1}
            className="flex-1 p-4 focus:outline-none lg:p-6"
          >
            {children}
          </main>
        </div>
      </div>
      <CommandPalette t={t} items={items} closeLabel={closeLabel} />
      <IdleWarning t={t.idle} closeLabel={closeLabel} />
      <AdminSessionWatcher />
    </AdminSessionProvider>
  );
}

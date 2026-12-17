import { AdminSessionWatcher } from "./AdminSessionWatcher";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { SkipLink } from "@/components/layout/skip-link";
import { CommandPalette, IdleWarning } from "@/components/shared/admin";
import { ADMIN_NAV } from "@/config/admin/nav";
import { AdminSessionProvider } from "@/store/provider/AdminSessionProvider";
import type { AdminShellProps } from "@/types/components/layout/admin";

// The LEDGER frame (D-155, plan 16 §7): sidebar, top bar, content; the palette, idle warning and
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
  return (
    <AdminSessionProvider init={staff}>
      <SkipLink />
      <div className="flex min-h-dvh">
        <AdminSidebar t={t} items={items} />
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminTopbar t={t} items={items} />
          <main id="main" tabIndex={-1} className="flex-1 px-4 py-6 lg:px-8">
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

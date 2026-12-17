import { AdminMobileNav } from "./AdminMobileNav";
import { AdminUserMenu } from "./AdminUserMenu";
import { PaletteButton } from "./PaletteButton";
import type { AdminTopbarProps } from "@/types/components/layout/admin";

// Top bar (plan 16 §7): menu button (small screens), "Admin", search (⌘K), account menu.
export function AdminTopbar({ t, items }: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-border bg-bg px-4 py-2">
      <AdminMobileNav t={t} items={items} />
      <p className="text-sm font-semibold">{t.shell.breadcrumbHome}</p>
      <div className="flex flex-1 justify-center">
        <PaletteButton t={t} />
      </div>
      <AdminUserMenu t={t} />
    </header>
  );
}

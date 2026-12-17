"use client";

import { Icon } from "@/components/ui/icon";
import { useIsMac } from "@/hooks/common/use-is-mac";
import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import { selectSetPaletteOpen } from "@/store/admin/ui/admin-ui-selectors";
import type { AdminTextProps } from "@/types/components/layout/admin";

// Opens the ⌘K palette by touch or click (plan 16 §7); shows the shortcut for this device.
export function PaletteButton({ t }: AdminTextProps) {
  const setOpen = useAdminUiStore(selectSetPaletteOpen);
  const mac = useIsMac();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-keyshortcuts="Meta+K Control+K"
      className="flex min-h-11 w-full max-w-xs items-center gap-2 border border-border px-3 text-sm text-fg-muted hover:border-border-strong"
    >
      <Icon name="search" size={16} />
      <span className="flex-1 text-left">{t.shell.searchButton}</span>
      <kbd className="hidden font-sans text-xs sm:inline">
        {mac ? t.shell.searchShortcutMac : t.shell.searchShortcutOther}
      </kbd>
    </button>
  );
}

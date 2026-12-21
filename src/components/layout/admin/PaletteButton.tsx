"use client";

import { Icon } from "@/components/ui/icon";
import { useIsMac } from "@/hooks/common/use-is-mac";
import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import { selectSetPaletteOpen } from "@/store/admin/ui/admin-ui-selectors";
import type { AdminTextProps } from "@/types/components/layout/admin";

// Opens the ⌘K palette by touch or click (plan 16 §7); shows the shortcut for this
// device. Phones get the icon only.
export function PaletteButton({ t }: AdminTextProps) {
  const setOpen = useAdminUiStore(selectSetPaletteOpen);
  const mac = useIsMac();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-keyshortcuts="Meta+K Control+K"
      className="flex size-11 shrink-0 items-center justify-center gap-2 rounded-control text-sm text-fg-muted transition-colors duration-(--duration-fast) hover:text-fg md:h-10 md:w-56 md:justify-start md:border md:border-border md:bg-bg-subtle md:px-3 md:hover:border-border-strong"
    >
      <Icon name="search" size={16} />
      <span className="flex-1 text-start max-md:sr-only">
        {t.shell.searchButton}
      </span>
      <kbd className="hidden font-sans text-xs md:inline">
        {mac ? t.shell.searchShortcutMac : t.shell.searchShortcutOther}
      </kbd>
    </button>
  );
}

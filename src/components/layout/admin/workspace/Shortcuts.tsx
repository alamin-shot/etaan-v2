"use client";

import { Modal } from "@/components/ui/modal";
import { Switch } from "@/components/ui/switch";
import { ADMIN_SHORTCUTS } from "@/constants/admin/shortcuts";
import { useShortcuts } from "@/hooks/admin/shell/use-shortcuts";
import type { ShortcutsProps } from "@/types/components/layout/admin-workspace";

// Listens for the keys, and shows them all after "?".
export function Shortcuts({ t, closeLabel }: ShortcutsProps) {
  const { on, open, setOn, close } = useShortcuts();
  return (
    <Modal open={open} onClose={close} title={t.title} closeLabel={closeLabel}>
      <div className="flex flex-col gap-4">
        <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 text-sm">
          {ADMIN_SHORTCUTS.map(({ id, key }) => (
            <div key={id} className="contents">
              <dt>
                <kbd className="inline-flex min-w-8 justify-center rounded-control border border-border bg-bg-subtle px-2 py-1 font-sans text-xs">
                  {key}
                </kbd>
              </dt>
              <dd>{t.keys[id]}</dd>
            </div>
          ))}
        </dl>
        <Switch
          label={t.use}
          checked={on}
          onChange={(event) => setOn(event.target.checked)}
        />
        <p className="text-sm text-fg-muted">{t.hint}</p>
      </div>
    </Modal>
  );
}

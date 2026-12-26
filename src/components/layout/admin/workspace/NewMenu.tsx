"use client";

import { Dropdown } from "@/components/ui/dropdown";
import { useNewMenu } from "@/hooks/admin/workspace/use-new-menu";
import type { NewMenuProps } from "@/types/components/layout/admin-workspace";

// "New" in the top bar: whatever this person may add, from every page. Shortcut: N.
export function NewMenu({ items, t }: NewMenuProps) {
  const choose = useNewMenu(items);
  if (!items.length) return null;
  return (
    <Dropdown
      label={t.label}
      items={items.map(({ id }) => ({ id, label: t.items[id] }))}
      onSelect={choose}
      shortcut="n"
      className="h-10 min-h-10 shrink-0 px-3"
    />
  );
}

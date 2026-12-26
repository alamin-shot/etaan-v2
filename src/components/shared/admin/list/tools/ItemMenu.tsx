"use client";

import type { MouseEvent } from "react";

import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { MenuPopover } from "@/components/ui/dropdown";
import { IconButton } from "@/components/ui/icon-button";
import { useItemMenu } from "@/hooks/admin/common/use-item-menu";
import { fill } from "@/lib/text/fill";
import type { ItemMenuProps } from "@/types/components/shared/admin-items";

// ⋯ at the end of a row: open, on or off, copy, delete (plan 26 A).
export function ItemMenu(props: ItemMenuProps) {
  const { menu, items, pending, choose } = useItemMenu(props);
  if (!items.length) return null;
  const label = fill(props.t.more, { name: props.row.name });
  return (
    <>
      <IconButton
        icon={<AdminIcon name="more" />}
        variant="ghost"
        size="sm"
        label={label}
        aria-haspopup="menu"
        aria-expanded={menu.open}
        disabled={pending}
        onClick={(event: MouseEvent<HTMLButtonElement>) =>
          menu.toggle(props.row.id, event.currentTarget)
        }
      />
      {menu.open ? (
        <MenuPopover
          label={label}
          open
          onClose={menu.close}
          anchorRef={menu.anchorRef}
          placement="bottom-end"
          items={items}
          menuRef={menu.menuRef}
          onKeyDown={menu.onMenuKeyDown}
          onChoose={choose}
        />
      ) : null}
    </>
  );
}

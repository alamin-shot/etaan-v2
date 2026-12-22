import { LazyRowDialogs } from "./LazyRowDialogs";
import { MenuPopover } from "@/components/ui/dropdown";
import { fill } from "@/lib/text/fill";
import type { RowActionsMenuProps } from "@/types/components/pages/admin-products";

// The one ⋯ menu of the table, and its confirms (loaded when a menu first opens).
export function RowActionsMenu({ actions, t }: RowActionsMenuProps) {
  const { menu } = actions;
  if (!actions.canOpenMenu) return null;
  return (
    <>
      <MenuPopover
        label={fill(t.products.rowActions.more, { name: menu.row?.name ?? "" })}
        open={menu.open}
        onClose={menu.close}
        anchorRef={menu.anchorRef}
        placement="bottom-end"
        items={actions.items}
        menuRef={menu.menuRef}
        onKeyDown={menu.onMenuKeyDown}
        onChoose={actions.choose}
      />
      {menu.row ? <LazyRowDialogs actions={actions} t={t} /> : null}
    </>
  );
}

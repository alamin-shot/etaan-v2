import type { ItemMenuProps } from "@/types/components/shared/admin-items";
import type { DropdownItem } from "@/types/components/ui/menu";
import type { ItemAction } from "@/types/admin/items";

// "on" only for what is off, "off" only for what is on.
const fits = (action: ItemAction, active: boolean | undefined) =>
  action === "on"
    ? active === false
    : action === "off"
      ? active === true
      : true;

// The entries of a row's ⋯ menu, always in the same order: open, on or off, copy, delete.
export function itemMenu({ row, actions, t }: ItemMenuProps): DropdownItem[] {
  return [
    ...(row.opens ? [{ id: "open", label: t.open }] : []),
    ...actions
      .filter((action) => fits(action, row.active))
      .map((action) => ({
        id: action,
        label: t.actions[action],
        danger: action === "delete",
        icon: action === "delete" ? ("trash" as const) : undefined,
      })),
  ];
}

import { ITEM_ACTION_NEEDS, ITEM_KINDS } from "@/constants/admin/items";
import type { ItemAction, ItemKind } from "@/types/admin/items";
import type { PermissionCode } from "@/types/admin/staff";

export const itemPermission = (
  kind: ItemKind,
  action: ItemAction,
): PermissionCode => `${ITEM_KINDS[kind].area}.${ITEM_ACTION_NEEDS[action]}`;

// What this person may do with things of this kind, in menu order.
export function allowedActions(
  kind: ItemKind,
  permissions: readonly string[],
): ItemAction[] {
  const known: readonly ItemAction[] = ITEM_KINDS[kind].actions;
  return known.filter((action) =>
    permissions.includes(itemPermission(kind, action)),
  );
}

export const isItemKind = (name: string): name is ItemKind =>
  name in ITEM_KINDS;

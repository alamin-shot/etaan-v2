"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { ITEM_UNDO, UNDO_SECONDS } from "@/constants/admin/items";
import { useActionKey } from "@/hooks/admin/common/use-action-key";
import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import { useUiStore } from "@/hooks/store/use-ui-store";
import { doneText } from "@/lib/admin/items/done-text";
import { itemHref } from "@/lib/admin/items/item-href";
import {
  selectSetItemProblems,
  selectSetSelection,
} from "@/store/admin/ui/admin-ui-selectors";
import { selectPushToast } from "@/store/ui/ui-selectors";
import type { ItemAction, ItemChange, ItemKind } from "@/types/admin/items";
import type { ItemsText, UndoableAction } from "@/types/admin/items";
import type { ItemActionsState } from "@/types/hooks/admin-items";
import type { ToastAction } from "@/types/store/ui-feedback";

const service = () => import("@/services/admin/items");
const canUndo = (action: ItemAction): action is UndoableAction =>
  action in ITEM_UNDO;

// Switch on or off, copy, delete and restore, for one row or all ticked ones (plan 26 A, B). What
// worked is said in a message with "Undo"; what didn't stands above the list with its reason.
export function useItemActions(kind: ItemKind, t: ItemsText): ItemActionsState {
  const router = useRouter();
  const key = useActionKey();
  const pushToast = useUiStore(selectPushToast);
  const setProblems = useAdminUiStore(selectSetItemProblems);
  const setSelection = useAdminUiStore(selectSetSelection);
  const [pending, startTransition] = useTransition();

  const next = (
    action: ItemAction,
    done: ItemChange["done"],
  ): ToastAction | undefined => {
    const ids = done.map(({ id }) => id);
    if (canUndo(action)) {
      const undo = () => void change(ITEM_UNDO[action], ids);
      return { label: t.undo, onClick: undo };
    }
    const href = done[0]?.newId ? itemHref(kind, done[0].newId) : null;
    return href && done.length === 1
      ? { label: t.openCopy, onClick: () => router.push(href) }
      : undefined;
  };

  // Also called from the message, when the row it came from is gone.
  async function change(action: ItemAction, ids: readonly string[]) {
    setProblems(null);
    const { changeItems } = await service();
    const result = await changeItems(kind, action, ids, key.current());
    key.settle(result);
    if (!result.ok) return setProblems({ text: t.failed, items: [] });
    const { done, failed } = result.data;
    if (failed.length) setProblems({ text: t.failedTitle, items: failed });
    if (done.length) {
      const seconds = UNDO_SECONDS;
      const text = doneText(action, done, t);
      pushToast(text, { action: next(action, done), seconds });
    }
    setSelection([]);
    router.refresh();
  }

  return {
    pending,
    run: (action, ids) => startTransition(() => change(action, ids)),
  };
}

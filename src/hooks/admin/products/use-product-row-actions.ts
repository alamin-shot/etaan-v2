"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { useRowMenu } from "@/hooks/common/use-row-menu";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import { rowMenuItems } from "@/lib/admin/products/row-menu-items";
import { fill } from "@/lib/text/fill";
import type { ProductTableRow } from "@/types/components/pages/admin-products";
import type { AdminMessages } from "@/types/forms/admin";
import type { HasPermission } from "@/types/hooks/admin-list";
import type {
  BulkNotice,
  ProductRowActionsState,
  RowDialog,
} from "@/types/hooks/admin-products";

const service = () => import("@/services/admin/products");

// Edit / Duplicate / Archive / Delete on one row (D-277). Duplicate opens the copy; archive and
// delete ask first, then the server list refreshes.
export function useProductRowActions(
  can: HasPermission,
  setNotice: (notice: BulkNotice | null) => void,
  t: AdminMessages,
  /** With the bin (plan 26): deletes at once, with "Undo". */
  toBin?: (id: string) => void,
): ProductRowActionsState {
  const text = t.products.rowActions;
  const router = useRouter();
  const menu = useRowMenu<ProductTableRow>();
  const [dialog, setDialog] = useState<RowDialog | null>(null);
  const [pending, startTransition] = useTransition();
  const { row } = menu;
  const failed = (code: string) =>
    setNotice({
      kind: "error",
      text:
        code === "NOT_DELETABLE"
          ? t.productEditor.errors.notDeletable
          : t.products.failed,
    });

  const duplicate = (id: string) =>
    startTransition(async () => {
      const result = await (await service()).duplicateProduct(id);
      if (!result.ok) return failed(result.error.code);
      router.push(productEditorHref(result.data.id));
    });

  const confirm = () =>
    startTransition(async () => {
      if (!row || !dialog) return;
      const api = await service();
      const result =
        dialog === "archive"
          ? await api.bulkProducts({ action: "archive", ids: [row.id] })
          : await api.deleteProduct(row.id);
      setDialog(null);
      if (!result.ok) return failed(result.error.code);
      const done = dialog === "archive" ? text.archived : text.deleted;
      setNotice({ kind: "done", text: fill(done, { name: row.name }) });
      router.refresh();
    });

  return {
    menu,
    items: row ? rowMenuItems(row, can, text, Boolean(toBin)) : [],
    canEdit: can("products.edit") || can("inventory.edit"),
    canOpenMenu: can("products.edit") || can("products.create"),
    choose: (id) => {
      menu.closeAndReturn();
      setNotice(null);
      if (id === "edit" && row) router.push(productEditorHref(row.id));
      if (id === "duplicate" && row) duplicate(row.id);
      if (id === "delete" && toBin && row) return toBin(row.id);
      if (id === "archive" || id === "delete") setDialog(id);
    },
    dialog,
    closeDialog: () => setDialog(null),
    confirm,
    pending,
  };
}

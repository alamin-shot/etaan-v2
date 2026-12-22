"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { useBulkSelection } from "@/hooks/admin/common/use-bulk-selection";
import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import { fill } from "@/lib/text/fill";
import { selectSetNotice } from "@/store/admin/ui/admin-ui-selectors";
import type { AdminProductsText } from "@/types/components/pages/admin-products";
import type {
  ProductBulkAction,
  ProductBulkState,
} from "@/types/hooks/admin-products";

// Loaded with the first save: opening the list stays light (D-277).
const service = () => import("@/services/admin/products");

// Bulk publish / archive / change category (plan 17 §1): the ticked rows, the confirm dialog,
// the save, then a server refresh of the list. `resetKey` = the list view (see useBulkSelection).
export function useProductBulk(
  resetKey: string,
  t: AdminProductsText,
): ProductBulkState {
  const router = useRouter();
  const selection = useBulkSelection(resetKey);
  const [dialog, setDialog] = useState<ProductBulkAction | null>(null);
  const [categoryId, setCategoryId] = useState("");
  const setNotice = useAdminUiStore(selectSetNotice);
  const [pending, startTransition] = useTransition();
  const confirm = () => {
    if (!dialog || (dialog === "setCategory" && !categoryId)) return;
    const ids = [...selection.selected];
    startTransition(async () => {
      const result = await (
        await service()
      ).bulkProducts(
        dialog === "setCategory"
          ? { action: dialog, ids, categoryId }
          : { action: dialog, ids },
      );
      setDialog(null);
      if (!result.ok) return setNotice({ kind: "error", text: t.failed });
      const count = result.data.updated.length;
      setNotice({
        kind: "done",
        text: count ? fill(t.done, { count }) : t.unchanged,
      });
      selection.clear();
      router.refresh();
    });
  };
  return {
    selection,
    dialog,
    open: (action) => {
      setNotice(null);
      setDialog(action);
    },
    close: () => setDialog(null),
    categoryId,
    setCategoryId,
    pending,
    setNotice,
    confirm,
  };
}

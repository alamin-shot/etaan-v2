"use client";

import { useEffect } from "react";

import { useAdminUiStore } from "@/hooks/store/use-admin-ui-store";
import {
  selectNotice,
  selectSetNotice,
} from "@/store/admin/ui/admin-ui-selectors";

// The result of the last change to the products list. It outlives the table, which disappears when
// the change empties a filtered list, and is forgotten when staff leave the page.
export function useProductsNotice() {
  const setNotice = useAdminUiStore(selectSetNotice);
  useEffect(() => () => setNotice(null), [setNotice]);
  return useAdminUiStore(selectNotice);
}

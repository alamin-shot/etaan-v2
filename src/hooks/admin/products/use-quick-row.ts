"use client";

import { useState } from "react";

import type { ProductTableRow } from "@/types/components/pages/admin-products";
import type { QuickRowState } from "@/types/hooks/admin-product-changes";

// The row whose price or stock is being changed in the list.
export function useQuickRow(): QuickRowState {
  const [row, setRow] = useState<ProductTableRow | null>(null);
  const [part, setPart] = useState<QuickRowState["part"]>("price");
  return {
    row,
    part,
    open: (next, nextPart) => {
      setRow(next);
      setPart(nextPart);
    },
    close: () => setRow(null),
  };
}

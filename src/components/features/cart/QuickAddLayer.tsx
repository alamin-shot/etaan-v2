"use client";

import dynamic from "next/dynamic";

import { useQuickAdd } from "@/hooks/cart/use-quick-add";
import type { CartLayerProps } from "@/types/components/features/cart";

const QuickAddSheetView = dynamic(() =>
  import("./QuickAddSheetView").then((m) => m.QuickAddSheetView),
);

// The quick-add size sheet for every page; its code loads on the first "+" tap.
export function QuickAddLayer({ labels, soldOutLabel }: CartLayerProps) {
  const api = useQuickAdd({ added: labels.added, viewBag: labels.viewBag });
  if (!api.target) return null;
  return (
    <QuickAddSheetView
      {...api}
      target={api.target}
      labels={labels}
      soldOutLabel={soldOutLabel}
    />
  );
}

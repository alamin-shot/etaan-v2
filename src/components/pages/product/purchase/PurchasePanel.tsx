"use client";

import { Suspense } from "react";

import { PurchasePanelView } from "./PurchasePanelView";
import { SelectedPurchase } from "./SelectedPurchase";
import { defaultDetail } from "@/lib/catalog/default-detail";
import type { PurchasePanelProps } from "@/types/components/pages/product";

// Static HTML = first colour, no size, with its real price (also for crawlers); the browser then
// applies ?colour= and ?size=. Both states have the same height.
export function PurchasePanel(props: PurchasePanelProps) {
  return (
    <Suspense
      fallback={
        <PurchasePanelView {...props} detail={defaultDetail(props.data)} />
      }
    >
      <SelectedPurchase {...props} />
    </Suspense>
  );
}

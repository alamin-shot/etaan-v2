"use client";

import { PurchasePanelView } from "./PurchasePanelView";
import { useProductDetail } from "@/hooks/product/use-product-detail";
import type { PurchasePanelProps } from "@/types/components/pages/product";

// The buy box for the colour and size in the URL (inside Suspense, §13.3).
export function SelectedPurchase(props: PurchasePanelProps) {
  const detail = useProductDetail(props.data);
  return <PurchasePanelView {...props} detail={detail} />;
}

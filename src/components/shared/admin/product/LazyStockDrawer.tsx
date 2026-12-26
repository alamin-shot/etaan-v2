"use client";

import dynamic from "next/dynamic";

// The stock editor's code loads when staff first open it.
export const LazyStockDrawer = dynamic(
  () => import("./StockDrawer").then((module) => module.StockDrawer),
  { ssr: false },
);

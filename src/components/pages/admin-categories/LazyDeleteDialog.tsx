"use client";

import dynamic from "next/dynamic";

// Loaded when staff first press Delete; `ssr: false` keeps the list on screen meanwhile (D-275).
export const LazyDeleteDialog = dynamic(
  () =>
    import("./DeleteCategoryDialog").then(
      (module) => module.DeleteCategoryDialog,
    ),
  { ssr: false },
);

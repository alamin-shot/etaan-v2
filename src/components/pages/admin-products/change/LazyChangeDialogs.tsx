"use client";

import dynamic from "next/dynamic";

// Loads with the first press, so opening the list stays light (D-275).
export const LazyChangeDialogs = dynamic(
  () =>
    import("./ProductChangeDialogs").then(
      (module) => module.ProductChangeDialogs,
    ),
  { ssr: false },
);

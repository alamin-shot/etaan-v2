"use client";

import dynamic from "next/dynamic";

// The confirm dialogs load with the first ticked row, so opening the list stays light (D-275).
// `ssr: false` gives them their own loading boundary: without it the whole list would hide and
// fade in again while they load.
export const LazyBulkDialogs = dynamic(
  () =>
    import("./ProductBulkDialogs").then((module) => module.ProductBulkDialogs),
  { ssr: false },
);

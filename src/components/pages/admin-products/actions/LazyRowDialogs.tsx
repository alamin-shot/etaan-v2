"use client";

import dynamic from "next/dynamic";

// Loaded when a ⋯ menu first opens; `ssr: false` keeps the list on screen meanwhile (D-275).
export const LazyRowDialogs = dynamic(
  () => import("./RowDialogs").then((module) => module.RowDialogs),
  { ssr: false },
);

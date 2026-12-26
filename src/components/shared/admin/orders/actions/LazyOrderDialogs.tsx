"use client";

import dynamic from "next/dynamic";

// The step dialogs load when a step first asks; `ssr: false` keeps the page on screen meanwhile
// (D-275).
export const LazyOrderDialogs = dynamic(
  () => import("./OrderDialogs").then((module) => module.OrderDialogs),
  { ssr: false },
);

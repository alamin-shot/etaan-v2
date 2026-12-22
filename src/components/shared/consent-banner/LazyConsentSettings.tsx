"use client";

import dynamic from "next/dynamic";

// The settings (dialog and form code) load when somebody opens them.
export const LazyConsentSettings = dynamic(
  () => import("./ConsentSettings").then((module) => module.ConsentSettings),
  { ssr: false },
);

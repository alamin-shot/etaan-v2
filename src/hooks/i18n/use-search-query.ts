"use client";

import { useSearchParams } from "next/navigation";

// Current query string without "?". Needs a <Suspense> boundary on static pages (§13.3).
export function useSearchQuery() {
  return useSearchParams().toString();
}

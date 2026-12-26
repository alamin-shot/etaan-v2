"use client";

import { useRouter } from "next/navigation";

import { storeStartHidden } from "@/lib/admin/store-start-hidden";

// The first steps stay away in this browser.
export function useHideSteps() {
  const router = useRouter();
  return () => {
    storeStartHidden();
    router.refresh();
  };
}

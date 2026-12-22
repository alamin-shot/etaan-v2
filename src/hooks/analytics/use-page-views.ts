"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { trackEvent } from "@/services/analytics/track-event";

// One page view per page, client navigation included; a filter or sort change is not a new page.
export function usePageViews() {
  const pathname = usePathname();
  useEffect(() => trackEvent({ name: "page_view", params: {} }), [pathname]);
}

import { gtag } from "./gtag";
import { startAnalytics } from "./start-analytics";
import { safePageUrl } from "@/lib/analytics/safe-page-url";
import type { AnalyticsEvent } from "@/types/analytics/events";

// The one way to send an event (D-046). Does nothing without an ID or after "Reject".
export function trackEvent({ name, params }: AnalyticsEvent) {
  if (!startAnalytics()) return;
  gtag("event", name, {
    ...params,
    page_location: safePageUrl(location.href),
  });
}

import type { useReportWebVitals } from "next/web-vitals";

import { readConsent } from "@/lib/analytics/consent-cookie";
import { trackEvent } from "@/services/analytics/track-event";

const SENT = ["LCP", "INP", "CLS", "FCP", "TTFB"];

// Real visitors' speed (D-108), only after "Accept". A module-level function on purpose: the hook
// would report again for every new one.
export const sendWebVital: Parameters<typeof useReportWebVitals>[0] = (
  metric,
) => {
  if (!SENT.includes(metric.name) || readConsent() !== "granted") return;
  trackEvent({
    name: "web_vitals",
    params: {
      metric_name: metric.name,
      metric_value: metric.value,
      metric_rating: metric.rating,
      metric_id: metric.id,
      device: matchMedia("(max-width: 767px)").matches ? "phone" : "desktop",
    },
  });
};

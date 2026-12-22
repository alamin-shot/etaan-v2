import type { AnalyticsEvent } from "@/types/analytics/events";

export type TrackEventProps = {
  event: AnalyticsEvent;
  /** sessionStorage key: at most once per tab, e.g. a purchase. Holds no personal data. */
  onceKey?: string;
};

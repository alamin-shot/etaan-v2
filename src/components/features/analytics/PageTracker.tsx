"use client";

import { useReportWebVitals } from "next/web-vitals";

import { usePageViews } from "@/hooks/analytics/use-page-views";
import { sendWebVital } from "@/lib/analytics/send-web-vital";

// Page views and real-user speed. Renders nothing.
export function PageTracker() {
  usePageViews();
  useReportWebVitals(sendWebVital);
  return null;
}

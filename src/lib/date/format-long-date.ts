import { INTL_LOCALE } from "@/lib/date/format-date";

// "1 December 2026": the day in Bangladesh for an ISO date-time.
export function formatLongDate(iso: string) {
  return new Intl.DateTimeFormat(INTL_LOCALE, {
    dateStyle: "long",
    timeZone: "Asia/Dhaka",
  }).format(new Date(iso));
}

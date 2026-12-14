import { intlLocale } from "@/lib/date/format-date";
import type { Locale } from "@/types/i18n/locale";

// "1 December 2026" / "১ ডিসেম্বর, ২০২৬": the day in Bangladesh for an ISO date-time.
export function formatLongDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    dateStyle: "long",
    timeZone: "Asia/Dhaka",
  }).format(new Date(iso));
}

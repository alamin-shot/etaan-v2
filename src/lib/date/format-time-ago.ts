import { INTL_LOCALE } from "@/lib/date/format-date";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const formatter = new Intl.RelativeTimeFormat(INTL_LOCALE, {
  numeric: "auto",
  style: "short",
});

// "5 min. ago", "2 hr. ago", "yesterday" (plan 20 §e.5). Server only; show the exact time with it.
export function formatTimeAgo(iso: string, now = Date.now()) {
  const age = Math.max(0, now - Date.parse(iso));
  if (age < HOUR) return formatter.format(-Math.floor(age / MINUTE), "minute");
  if (age < DAY) return formatter.format(-Math.floor(age / HOUR), "hour");
  return formatter.format(-Math.floor(age / DAY), "day");
}

import { INTL_LOCALE } from "@/lib/date/format-date";

// "Nov 29, 2026, 6:00 AM" in Bangladesh time. Server only: browsers may word it differently.
export function formatFullTime(iso: string) {
  const date = new Date(iso);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(INTL_LOCALE, {
      ...options,
      timeZone: "Asia/Dhaka",
    }).format(date);
  const day = part({ day: "numeric", month: "short", year: "numeric" });
  const clock = part({ hour: "numeric", minute: "2-digit", hour12: true });
  return `${day}, ${clock}`;
}

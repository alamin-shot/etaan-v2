import { INTL_LOCALE } from "@/lib/date/format-date";

const timeZone = "Asia/Dhaka";

// "December 9, 12:00 AM" in Bangladesh time. Server only: browsers may word it differently.
export function formatDateTime(iso: string) {
  const date = new Date(iso);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(INTL_LOCALE, { ...options, timeZone });
  const day = part({ day: "numeric", month: "long" }).format(date);
  const clock = part({ hour: "numeric", minute: "2-digit", hour12: true });
  return `${day}, ${clock.format(date)}`;
}

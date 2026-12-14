import { intlLocale } from "@/lib/date/format-date";
import type { Locale } from "@/types/i18n/locale";

const timeZone = "Asia/Dhaka";

// "December 9, 12:00 AM" / "৯ ডিসেম্বর, রাত ১২:০০" in Bangladesh time. Bangla names the part of the
// day instead of AM/PM. Server only: browsers may word it differently.
export function formatDateTime(iso: string, locale: Locale) {
  const date = new Date(iso);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(intlLocale(locale), { ...options, timeZone });
  const day = part({ day: "numeric", month: "long" }).format(date);
  const clock = part({ hour: "numeric", minute: "2-digit", hour12: true });
  if (locale !== "bn") return `${day}, ${clock.format(date)}`;
  const time = clock
    .formatToParts(date)
    .filter((item) => item.type !== "dayPeriod")
    .map((item) => item.value)
    .join("")
    .trim();
  const period = part({ hour: "numeric", dayPeriod: "short", hour12: true })
    .formatToParts(date)
    .find((item) => item.type === "dayPeriod")
    ?.value.replace("রাত্রি", "রাত"); // Intl gives the formal word for "night"
  return `${day}, ${period ?? ""} ${time}`;
}

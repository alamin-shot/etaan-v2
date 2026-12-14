import type { Locale } from "@/types/i18n/locale";

const INTL_LOCALE: Record<Locale, string> = { en: "en-BD", bn: "bn-BD" };

export function intlLocale(locale: Locale) {
  return INTL_LOCALE[locale];
}

// Formats an ISO date in UTC (the day never shifts) with the locale's digits and names.
export function formatIsoDate(
  iso: string,
  locale: Locale,
  options: Intl.DateTimeFormatOptions,
) {
  const [y = 1970, m = 1, d = 1] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    ...options,
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

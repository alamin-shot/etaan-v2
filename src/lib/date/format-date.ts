// The one Intl locale of the store (English, Bangladesh conventions; D-238).
export const INTL_LOCALE = "en-BD";

// Formats an ISO date in UTC (the day never shifts).
export function formatIsoDate(
  iso: string,
  options: Intl.DateTimeFormatOptions,
) {
  const [y = 1970, m = 1, d = 1] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(INTL_LOCALE, {
    ...options,
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

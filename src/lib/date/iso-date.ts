// Calendar dates as "YYYY-MM-DD" strings, calculated in UTC so time zones never shift the day.
export function isoToUtc(iso: string) {
  const [y = 1970, m = 1, d = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function utcToIso(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number) {
  const date = isoToUtc(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return utcToIso(date);
}

// Same day in another month, clamped to that month's last day (31 Jan + 1 month → 28/29 Feb).
export function addMonths(iso: string, months: number) {
  const date = isoToUtc(iso);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const lastDay = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0),
  ).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return utcToIso(date);
}

export function isWithin(iso: string, min?: string, max?: string) {
  return (!min || iso >= min) && (!max || iso <= max);
}

// Today in Bangladesh (Asia/Dhaka), whatever the device or server time zone is.
export function todayInDhaka(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(
    now,
  );
}

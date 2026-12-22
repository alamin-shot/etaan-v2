const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000;

// The Bangladesh calendar day of a moment, "YYYY-MM-DD". Bangladesh is UTC+6 all year, so a plain
// shift is enough: fast enough for thousands of orders.
export const dhakaDay = (iso: string) =>
  new Date(new Date(iso).getTime() + DHAKA_OFFSET_MS)
    .toISOString()
    .slice(0, 10);

// A moment on a Bangladesh day, `minutes` after midnight.
export const dhakaTime = (day: string, minutes: number) =>
  new Date(
    new Date(`${day}T00:00:00Z`).getTime() - DHAKA_OFFSET_MS + minutes * 60_000,
  ).toISOString();

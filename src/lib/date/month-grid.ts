import { addDays, isoToUtc, utcToIso } from "@/lib/date/iso-date";

// Weeks of the month that contains `iso`, starting on `firstDay` (0 = Sunday). Days from the
// previous/next month fill the first and last week so every row has 7 dates.
export function monthGrid(iso: string, firstDay: number) {
  const date = isoToUtc(iso);
  const first = utcToIso(
    new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1)),
  );
  const lead = (isoToUtc(first).getUTCDay() - firstDay + 7) % 7;
  const start = addDays(first, -lead);
  const month = first.slice(0, 7);

  const weeks: string[][] = [];
  let cursor = start;
  do {
    const week = Array.from({ length: 7 }, (_, i) => addDays(cursor, i));
    weeks.push(week);
    cursor = addDays(cursor, 7);
  } while (cursor.slice(0, 7) === month);
  return weeks;
}

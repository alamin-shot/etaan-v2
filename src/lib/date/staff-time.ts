import { formatFullTime } from "@/lib/date/format-full-time";
import { formatIsoDate } from "@/lib/date/format-date";
import { todayInDhaka } from "@/lib/date/iso-date";
import type { StaffTime } from "@/types/admin/staff-time";

// Admin lists (D-310), Bangladesh time: "Today, 9:24 AM", "Nov 29", "Nov 29, 2025" for other
// years, with the full date and time beside it. Server only, like formatFullTime.
export function staffTime(
  iso: string,
  today: string,
  now = new Date(),
): StaffTime {
  const full = formatFullTime(iso);
  const day = todayInDhaka(new Date(iso));
  const current = todayInDhaka(now);
  const clock = full.slice(full.lastIndexOf(", ") + 2);
  const thisYear = day.slice(0, 4) === current.slice(0, 4);
  const date = formatIsoDate(day, {
    day: "numeric",
    month: "short",
    ...(thisYear ? {} : { year: "numeric" }),
  });
  return { iso, full, short: day === current ? `${today}, ${clock}` : date };
}

import { dhakaDay, dhakaTime } from "@/lib/date/dhaka-day";
import type { FormMoment } from "@/types/forms/moment";

const CLOCK = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka",
  hour: "2-digit",
  minute: "2-digit",
});

// A moment ⇄ the day and time fields of a form, always in Bangladesh time.
export const toMoment = (iso: string | null): FormMoment =>
  iso
    ? { day: dhakaDay(iso), time: CLOCK.format(new Date(iso)) }
    : { day: "", time: "00:00" };

export function fromMoment({ day, time }: FormMoment): string | null {
  if (!day) return null;
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return dhakaTime(day, hours * 60 + minutes);
}

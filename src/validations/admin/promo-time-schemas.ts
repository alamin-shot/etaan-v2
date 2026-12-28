import type { z } from "zod";

import { fromMoment } from "@/lib/date/moment";
import { momentSchema } from "@/validations/admin/moment-schema";
import type { DiscountErrors } from "@/types/forms/admin-discount";

// A whole number from 1 to max.
export const isWithin = (text: string, max: number) =>
  /^\d+$/.test(text) && Number(text) >= 1 && Number(text) <= max;

// The end is empty or later than the start.
export const endsLater = (v: {
  startsAt: z.infer<typeof momentSchema>;
  endsAt: z.infer<typeof momentSchema>;
}) => {
  const [start, end] = [fromMoment(v.startsAt), fromMoment(v.endsAt)];
  return !start || !end || end > start;
};

export const startMoment = (t: DiscountErrors) =>
  momentSchema.refine(({ day }) => day !== "", {
    path: ["day"],
    message: t.starts,
  });

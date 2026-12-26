import { z } from "zod";

import { REPORT_KINDS } from "@/constants/admin/reports";
import { emptyIsUnset } from "@/validations/api/admin/list-query";

const day = z.iso.date();

// The page's address; the dates get their defaults and limits in reportPeriod.
export const reportQuerySchema = z.object({
  kind: emptyIsUnset(z.enum(REPORT_KINDS)).default("sales-by-day"),
  from: emptyIsUnset(day),
  to: emptyIsUnset(day),
});

// GET /admin/reports/{kind}: rows with the kind's own numbers (money in poisha), best first.
export const reportSchema = z.object({
  from: day,
  to: day,
  rows: z.array(
    z
      .object({ key: z.string(), label: z.string() })
      .catchall(z.union([z.number(), z.string(), z.null()])),
  ),
  totals: z.record(z.string(), z.number()),
  truncated: z.boolean().optional(),
});

import { overviewQuerySchema } from "@/validations/api/admin/overview-schemas";
import type { OverviewQuery } from "@/types/api/admin/overview";

// URL → overview range (plan 16 §2): a bad or partial custom range falls back to the default.
export function parseOverviewParams(
  params: Record<string, string | string[] | undefined>,
): OverviewQuery {
  const one = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;
  const parsed = overviewQuerySchema.safeParse({
    range: one(params.range),
    from: one(params.from),
    to: one(params.to),
  });
  return parsed.success ? parsed.data : { range: "7d" };
}

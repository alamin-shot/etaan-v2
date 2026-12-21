import { RangePicker } from "./RangePicker";
import { parseOverviewParams } from "@/lib/admin/parse-overview-params";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OverviewViewProps } from "@/types/components/pages/admin-overview";

// The date range read from the URL on the server, so the right button is active at first paint.
export async function OverviewRange({ searchParams }: OverviewViewProps) {
  const [params, t] = await Promise.all([searchParams, getDictionary("admin")]);
  return <RangePicker value={parseOverviewParams(params)} t={t.overview} />;
}

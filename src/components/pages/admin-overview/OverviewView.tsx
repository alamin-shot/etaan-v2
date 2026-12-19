import { KpiGrid } from "./sections/KpiGrid";
import { OverviewLists } from "./sections/OverviewLists";
import { RevenueSection } from "./sections/RevenueSection";
import { RangePicker } from "./range/RangePicker";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { parseOverviewParams } from "@/lib/admin/parse-overview-params";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { overviewSchema } from "@/validations/api/admin/overview-schemas";
import type { OverviewViewProps } from "@/types/components/pages/admin-overview";

const demo = () =>
  isDemoEnabled({
    MOCK_BACKEND: process.env.MOCK_BACKEND,
    VERCEL_ENV: process.env.VERCEL_ENV,
  });

// The overview (plan 16 §6): range in the URL, all numbers rendered on the server. A failed
// load throws to the console error page ("Try again").
export async function OverviewView({ searchParams }: OverviewViewProps) {
  const params = await searchParams;
  const query = parseOverviewParams(params);
  const returnTo = `/admin?${new URLSearchParams(Object.entries(query).filter(([, v]) => v)).toString()}`;
  const [, t] = await Promise.all([
    requirePermission("overview.view", returnTo),
    getDictionary("admin"),
  ]);
  const result = await staffData(
    { method: "GET", path: "/admin/overview", query },
    overviewSchema,
  );
  if (!result.ok) throw new Error(`Overview failed: ${result.error.code}`);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold">{t.overview.heading}</h1>
        <RangePicker value={query} t={t.overview} />
        {demo() && (
          <p className="text-sm text-fg-muted">{t.overview.mockNotice}</p>
        )}
      </div>
      <KpiGrid overview={result.data} t={t} />
      <RevenueSection overview={result.data} t={t} />
      <OverviewLists overview={result.data} t={t} />
    </div>
  );
}

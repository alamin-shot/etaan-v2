import { KpiGrid } from "./sections/KpiGrid";
import { OrdersOverview } from "./sections/OrdersOverview";
import { OverviewLists } from "./sections/OverviewLists";
import { RevenueSection } from "./sections/RevenueSection";
import { parseOverviewParams } from "@/lib/admin/parse-overview-params";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { overviewSchema } from "@/validations/api/admin/overview-schemas";
import type { OverviewViewProps } from "@/types/components/pages/admin-overview";

// All numbers, rendered on the server for the range in the URL. A failed load throws to the
// console error page ("Try again"). The permission check and the data load side by side (the backend
// checks the token itself); a refusal wins.
export async function OverviewData({ searchParams }: OverviewViewProps) {
  const query = parseOverviewParams(await searchParams);
  const returnTo = `/admin?${new URLSearchParams(Object.entries(query).filter(([, v]) => v)).toString()}`;
  const [, t, result] = await Promise.all([
    requirePermission("overview.view", returnTo),
    getDictionary("admin"),
    staffData(
      { method: "GET", path: "/admin/overview", query },
      overviewSchema,
    ),
  ]);
  if (!result.ok) throw new Error(`Overview failed: ${result.error.code}`);
  return (
    <>
      <KpiGrid overview={result.data} t={t} />
      <RevenueSection overview={result.data} t={t} />
      <OrdersOverview overview={result.data} t={t} />
      <OverviewLists overview={result.data} t={t} />
    </>
  );
}

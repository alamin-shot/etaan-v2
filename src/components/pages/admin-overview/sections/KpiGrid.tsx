import { StatCard } from "@/components/shared/admin";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

const LABEL_KEY = {
  sales: "kpiSales",
  orders: "kpiOrders",
  aov: "kpiAov",
  returnRate: "kpiReturnRate",
  codDue: "kpiCodDue",
} as const;

// The five KPIs (D-250 Q5), each against the previous period.
export function KpiGrid({ overview, t }: OverviewSectionProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {overview.kpis.map((kpi) => (
        <li key={kpi.key}>
          <StatCard
            label={t.overview[LABEL_KEY[kpi.key]]}
            kpi={kpi}
            t={t.overview}
          />
        </li>
      ))}
    </ul>
  );
}

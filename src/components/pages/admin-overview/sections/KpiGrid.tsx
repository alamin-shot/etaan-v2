import { StatCard } from "@/components/shared/admin";
import { cn } from "@/lib/cn";
import type { OverviewSectionProps } from "@/types/components/pages/admin-overview";

const CARD = {
  sales: { label: "kpiSales", icon: "taka", tone: "accent" },
  orders: { label: "kpiOrders", icon: "cart", tone: "info" },
  aov: { label: "kpiAov", icon: "receipt", tone: "violet" },
  returnRate: { label: "kpiReturnRate", icon: "undo", tone: "danger" },
  codDue: { label: "kpiCodDue", icon: "truck", tone: "success" },
  profit: { label: "kpiProfit", icon: "wallet", tone: "accent" },
  returning: { label: "kpiReturning", icon: "users", tone: "info" },
} as const;

// The KPIs (D-250 Q5, plan 25 N), each against the previous period.
export function KpiGrid({ overview, t }: OverviewSectionProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2",
        overview.kpis.length > 5 ? "xl:grid-cols-4" : "xl:grid-cols-5",
      )}
    >
      {overview.kpis.map((kpi) => (
        <li key={kpi.key}>
          <StatCard
            label={t.overview[CARD[kpi.key].label]}
            icon={CARD[kpi.key].icon}
            tone={CARD[kpi.key].tone}
            kpi={kpi}
            t={t.overview}
          />
        </li>
      ))}
    </ul>
  );
}

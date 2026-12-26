import { Fragment } from "react";
import type { ReactNode } from "react";

import { BestSizes } from "./BestSizes";
import { KpiGrid } from "./KpiGrid";
import { LowStock } from "./LowStock";
import { OrdersBySource } from "./OrdersBySource";
import { OrdersByStatus } from "./OrdersByStatus";
import { RecentActivity } from "./RecentActivity";
import { RecentOrders } from "./RecentOrders";
import { RevenueSection } from "./RevenueSection";
import { TopProducts } from "./TopProducts";
import { cardRows } from "@/lib/admin/overview-cards";
import type { OverviewCard } from "@/types/admin/overview";
import type { OverviewCardsProps } from "@/types/components/pages/admin-overview";

// The chosen cards in the chosen order.
export function OverviewCards({ cards, ...props }: OverviewCardsProps) {
  const card: Record<OverviewCard, ReactNode> = {
    kpis: <KpiGrid {...props} />,
    revenue: <RevenueSection {...props} />,
    orders: <OrdersByStatus {...props} />,
    recent: <RecentOrders {...props} />,
    sources: <OrdersBySource {...props} />,
    sizes: <BestSizes {...props} />,
    products: <TopProducts {...props} />,
    stock: <LowStock {...props} />,
    activity: <RecentActivity {...props} />,
  };
  return cardRows(cards).map(([first, ...more]) =>
    first === undefined ? null : first === "kpis" || first === "revenue" ? (
      <Fragment key={first}>{card[first]}</Fragment>
    ) : (
      <div
        key={first}
        className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3"
      >
        {[first, ...more].map((id) => (
          <Fragment key={id}>{card[id]}</Fragment>
        ))}
      </div>
    ),
  );
}

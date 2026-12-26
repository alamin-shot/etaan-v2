import { ok } from "./answer.mjs";
import { orderRow, orders } from "./orders.mjs";

const DAY = 86_400_000;
const SALES = [18, 24, 21, 32, 27, 38, 35];
const day = (ago) =>
  new Date(Date.now() - ago * DAY).toISOString().slice(0, 10);
const kpi = (key, format, value, previous, count) => ({
  key,
  format,
  value,
  previous,
  ...(count && { count }),
});

// Made-up figures of the last seven days, whatever period is chosen.
export const OVERVIEW = {
  "GET /overview": ({ staff }) => {
    const statuses = orders.map((one) => one.status.delivery);
    return ok({
      period: { from: day(6), to: day(0) },
      kpis: [
        kpi("sales", "money", 19_500_000, 16_200_000),
        kpi("orders", "count", 84, 71),
        kpi("aov", "money", 232_100, 228_200),
        kpi("returnRate", "percent", 4.2, 5.1),
        kpi("codDue", "money", 6_400_000, 5_900_000, 27),
        ...(staff.permissions.includes("products.cost")
          ? [kpi("profit", "money", 8_100_000, 6_900_000)]
          : []),
        kpi("returning", "percent", 31.5, 28),
      ],
      revenue: SALES.map((value, index) => ({
        date: day(6 - index),
        value: value * 100_000,
        previous: (SALES.at(-index - 1) - 6) * 100_000,
      })),
      topProducts: [
        { id: "linen-shirt", name: "Linen shirt", sold: 42 },
        { id: "cotton-polo", name: "Cotton polo", sold: 31 },
      ],
      ordersByStatus: [...new Set(statuses)].map((status) => ({
        status,
        count: statuses.filter((one) => one === status).length,
      })),
      ordersBySource: [
        { source: "web", count: 51 },
        { source: "facebook", count: 22 },
        { source: "phone", count: 11 },
      ],
      bestSizes: [
        { size: "M", sold: 48 },
        { size: "L", sold: 36 },
        { size: "XL", sold: 17 },
      ],
      recentOrders: orders.slice(0, 5).map(orderRow),
      lowStock: [
        { id: "linen-shirt", name: "Linen shirt", left: 4, threshold: 5 },
      ],
      recentActivity: [],
    });
  },
};

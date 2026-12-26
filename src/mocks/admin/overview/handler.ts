import { overviewPeriod } from "@/lib/admin/overview-period";
import { addDays, todayInDhaka } from "@/lib/date/iso-date";
import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { readAudit } from "@/mocks/admin/audit/store";
import { toOrderRow } from "@/mocks/admin/orders/order-rows";
import { lowStock } from "@/mocks/admin/overview/low-stock";
import {
  countByStatus,
  ordersIn,
  orderTotals,
  salesByDay,
  topProducts,
} from "@/mocks/admin/overview/order-stats";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { listOrders } from "@/mocks/handlers/orders/order-store";
import { ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { overviewQuerySchema } from "@/validations/api/admin/overview-schemas";
import type { Overview, OverviewKpi } from "@/types/api/admin/overview";
import type { MockHandler } from "@/types/mocks/handler";

const RECENT = 5;

// GET /admin/overview?range&from&to (plan 16 §6): needs overview.view. Every order figure is
// counted from the same orders the orders list shows (plan 22 §4.7). Recent orders name customers,
// so they need orders.view.
export const getOverview: MockHandler = async (request, { store, now }) => {
  const auth = await requireStaffPermission(store, request, "overview.view");
  if (!auth.ok) return auth.response;
  const input = validateInput(overviewQuerySchema, request.query);
  if (!input.ok) return input.response;
  const today = todayInDhaka(now);
  const { current, previous, days } = overviewPeriod(input.value, today);
  const [catalog, all, audit] = await Promise.all([
    loadCatalog(store),
    listOrders(store, now),
    readAudit(store, now),
  ]);
  const orders = ordersIn(all, current);
  const earlier = ordersIn(all, previous);
  const [value, before] = [orderTotals(orders), orderTotals(earlier)];
  const kpi = (
    key: Exclude<OverviewKpi["key"], "profit" | "returning">,
    format: OverviewKpi["format"],
  ): OverviewKpi => ({
    key,
    format,
    value: value[key],
    previous: before[key],
  });
  const sales = salesByDay(orders, current);
  const salesBefore = salesByDay(earlier, previous);
  const overview: Overview = {
    period: current,
    kpis: [
      kpi("sales", "money"),
      kpi("orders", "count"),
      kpi("aov", "money"),
      kpi("returnRate", "percent"),
      { ...kpi("codDue", "money"), count: value.codOrders },
    ],
    revenue: [...sales].map(([date, amount]) => ({
      date,
      value: amount,
      previous: salesBefore.get(addDays(date, -days)) ?? 0,
    })),
    topProducts: topProducts(orders),
    ordersByStatus: countByStatus(orders),
    recentOrders: auth.staff.permissions.includes("orders.view")
      ? all.slice(0, RECENT).map(toOrderRow)
      : null,
    lowStock: lowStock(catalog.products),
    recentActivity: audit.slice(0, RECENT),
  };
  return ok(overview);
};

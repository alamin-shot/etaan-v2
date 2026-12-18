import { overviewPeriod } from "@/lib/admin/overview-period";
import { todayInDhaka } from "@/lib/date/iso-date";
import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { readAudit } from "@/mocks/admin/audit/store";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import {
  dayStats,
  periodDates,
  periodTotals,
} from "@/mocks/admin/overview/day-stats";
import { lowStock, topProducts } from "@/mocks/admin/overview/product-lists";
import { addDays } from "@/lib/date/iso-date";
import { ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { overviewQuerySchema } from "@/validations/api/admin/overview-schemas";
import type { Overview } from "@/types/api/admin/overview";
import type { MockHandler } from "@/types/mocks/handler";

// GET /admin/overview?range&from&to (plan 16 §6): needs overview.view.
export const getOverview: MockHandler = async (request, { store, now }) => {
  const auth = await requireStaffPermission(store, request, "overview.view");
  if (!auth.ok) return auth.response;
  const input = validateInput(overviewQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { current, previous, days } = overviewPeriod(
    input.value,
    todayInDhaka(now),
  );
  const { products } = await loadCatalog(store);
  const thisPeriod = periodTotals(current);
  const before = periodTotals(previous);
  const kpi = (
    key: Overview["kpis"][number]["key"],
    format: Overview["kpis"][number]["format"],
    field: "sales" | "orders" | "aov" | "returnRate" | "codDue",
  ) => ({
    key,
    format,
    value: thisPeriod[field],
    previous: before[field],
  });
  const overview: Overview = {
    period: current,
    kpis: [
      kpi("sales", "money", "sales"),
      kpi("orders", "count", "orders"),
      kpi("aov", "money", "aov"),
      kpi("returnRate", "percent", "returnRate"),
      { ...kpi("codDue", "money", "codDue"), count: thisPeriod.codOrders },
    ],
    revenue: periodDates(current).map((date) => ({
      date,
      value: dayStats(date).sales,
      previous: dayStats(addDays(date, -days)).sales,
    })),
    topProducts: topProducts(products, current.from, days),
    lowStock: lowStock(products),
    recentActivity: (await readAudit(store, now)).slice(0, 5),
  };
  return ok(overview);
};

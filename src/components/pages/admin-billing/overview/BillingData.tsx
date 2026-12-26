import { CourierDebts } from "./CourierDebts";
import { StatTile } from "@/components/shared/admin";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatMoney } from "@/lib/money/format-money";
import { billingSummarySchema } from "@/validations/api/admin/billing-list-schemas";

// Four amounts, then the couriers that hold the shop's cash.
export async function BillingData() {
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("billing.view", "/admin/billing"),
    getDictionary("admin"),
    getDictionary("adminBilling"),
    staffData(
      { method: "GET", path: "/admin/billing/summary" },
      billingSummarySchema,
    ),
  ]);
  const sum = pageData(result, "Billing");
  const cards = [
    { id: "toCollect", icon: "cart", tone: "info" },
    { id: "withCouriers", icon: "truck", tone: "accent" },
    { id: "advances", icon: "wallet", tone: "success" },
    { id: "refundsDue", icon: "undo", tone: "danger" },
  ] as const;
  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ id, icon, tone }) => (
          <li key={id}>
            <StatTile
              label={t.cards[id]}
              value={formatMoney(sum[id].amount)}
              icon={icon}
              tone={tone}
            />
          </li>
        ))}
      </ul>
      <CourierDebts
        couriers={sum.couriers}
        canBook={staff.permissions.includes("billing.settle")}
        admin={admin}
        t={t}
      />
    </>
  );
}

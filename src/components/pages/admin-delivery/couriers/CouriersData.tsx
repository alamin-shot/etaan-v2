import { CourierForm } from "./CourierForm";
import { CouriersTable } from "./CouriersTable";
import { listTools } from "@/lib/admin/list/list-tools";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { courierListSchema } from "@/validations/api/admin/courier-schemas";

// All couriers; adding and changing them is for Owner and Admin.
export async function CouriersData() {
  const [staff, admin, t, result, tools] = await Promise.all([
    requirePermission("couriers.view", "/admin/delivery"),
    getDictionary("admin"),
    getDictionary("adminDelivery"),
    staffData({ method: "GET", path: "/admin/couriers" }, courierListSchema),
    listTools("couriers"),
  ]);
  const { items } = pageData(result, "Couriers");
  return (
    <>
      {staff.permissions.includes("couriers.create") ? (
        <div className="sm:self-end">
          <CourierForm t={t} ui={uiText(admin)} />
        </div>
      ) : null}
      <CouriersTable
        rows={items}
        canEdit={staff.permissions.includes("couriers.edit")}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}

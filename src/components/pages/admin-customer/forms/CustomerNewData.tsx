import { CustomerNewForm } from "./CustomerNewForm";
import { requirePermission } from "@/lib/admin/require-permission";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export async function CustomerNewData() {
  const [, admin, t] = await Promise.all([
    requirePermission("customers.create", "/admin/customers/new"),
    getDictionary("admin"),
    getDictionary("adminCustomers"),
  ]);
  return <CustomerNewForm t={t} ui={uiText(admin)} />;
}

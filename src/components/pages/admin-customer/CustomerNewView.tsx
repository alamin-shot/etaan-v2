import { CustomerNewData } from "./forms/CustomerNewData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { customersHref } from "@/lib/admin/customers/customers-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /admin/customers/new
export async function CustomerNewView() {
  const t = await getDictionary("adminCustomers");
  return (
    <ModulePage
      title={t.new}
      back={{ href: customersHref({}), label: t.back }}
      skeleton={<EditorSkeleton />}
      narrow
    >
      <CustomerNewData />
    </ModulePage>
  );
}

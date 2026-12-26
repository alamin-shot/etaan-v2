import { CustomerEdit } from "./forms/CustomerEdit";
import { PrivacyPanel } from "./privacy/PrivacyPanel";
import { CustomerBlock } from "./sections/CustomerBlock";
import { CustomerFacts } from "./sections/CustomerFacts";
import { CustomerNotes } from "./sections/CustomerNotes";
import { CustomerOrders } from "./sections/CustomerOrders";
import { CustomerMarks } from "@/components/shared/admin/customers/CustomerMarks";
import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { NewLink } from "@/components/shared/admin/NewLink";
import { TaskPanel } from "@/components/shared/admin/tasks";
import {
  customerHref,
  customersHref,
} from "@/lib/admin/customers/customers-href";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { orderNewHref } from "@/lib/admin/orders/orders-href";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { customerSchema } from "@/validations/api/admin/customer-schemas";
import type { CustomerViewProps } from "@/types/components/pages/admin-customer";

// /admin/customers/{id}: numbers, contact, last orders, notes, and refusing the number.
export async function CustomerView({ params }: CustomerViewProps) {
  const { id } = await params;
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("customers.view", customerHref(id)),
    getDictionary("admin"),
    getDictionary("adminCustomers"),
    staffData(
      { method: "GET", path: `/admin/customers/${id}` },
      customerSchema,
    ),
  ]);
  const customer = pageData(result, "Customer");
  const { version, phone } = customer;
  const can = (code: (typeof staff.permissions)[number]) =>
    staff.permissions.includes(code);
  const action = { customer: { id, version, phone }, t, ui: uiText(admin) };
  return (
    <div className="flex flex-col gap-6">
      <EditorTitle
        backHref={customersHref({})}
        backLabel={t.back}
        title={customer.name}
      >
        <CustomerMarks row={customer} t={t} />
        {can("customers.edit") ? (
          <CustomerEdit
            key={version}
            customer={{ ...customer, id }}
            t={t}
            ui={action.ui}
          />
        ) : null}
        {isModuleOn("orderDesk") ? (
          <NewLink
            href={orderNewHref({ customer: id })}
            label={t.newOrder}
            permission="orders.create"
          />
        ) : null}
      </EditorTitle>
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-6 xl:order-2">
          <CustomerFacts customer={customer} admin={admin} t={t} />
          <CustomerBlock
            {...action}
            blocked={customer.blocked}
            reason={customer.blockedReason}
            canBlock={can("customers.block")}
          />
          <TaskPanel about={{ kind: "customers", id }} admin={admin} />
          <PrivacyPanel
            customer={{ id, version, name: customer.name }}
            permissions={staff.permissions}
            admin={admin}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
          <CustomerOrders customer={customer} admin={admin} t={t} />
          <CustomerNotes
            {...action}
            notes={customer.notes}
            canAdd={can("customers.edit")}
          />
        </div>
      </div>
    </div>
  );
}

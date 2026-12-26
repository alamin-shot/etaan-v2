import { CustomersTable } from "./CustomersTable";
import { CustomerPanel } from "./panel/CustomerPanel";
import { PanelFrame } from "@/components/shared/admin/side-panel";
import { FilterBar } from "@/components/shared/admin/list";
import { customerFilters } from "@/lib/admin/customers/customer-filters";
import { customersHref } from "@/lib/admin/customers/customers-href";
import { listTools } from "@/lib/admin/list/list-tools";
import { panelId } from "@/lib/admin/list/panel-param";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  customerListSchema,
  customerQuerySchema,
} from "@/validations/api/admin/customer-schemas";
import type { CustomersViewProps } from "@/types/components/pages/admin-customer";

// Filters and rows for the URL.
export async function CustomersData({ searchParams }: CustomersViewProps) {
  const params = await searchParams;
  const query = parseListParams(customerQuerySchema, params);
  const tools = await listTools("customers", params);
  const tTools = await getDictionary("adminTools");
  const panel = panelId(params);
  const [, admin, t, result] = await Promise.all([
    requirePermission("customers.view", customersHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminCustomers"),
    staffData(
      {
        method: "GET",
        path: "/admin/customers",
        query: { ...query, ...tools?.query },
      },
      customerListSchema,
    ),
  ]);
  const list = pageData(result, "Customers");
  return (
    <>
      <FilterBar filters={customerFilters(t, tools !== null)} t={admin.list} />
      <PanelFrame
        id={panel}
        title={admin.customerTitle}
        ids={list.items.map(({ id }) => id)}
        t={tTools.panel}
      >
        {panel ? (
          <CustomerPanel id={panel} admin={admin} t={tTools.panel} />
        ) : null}
      </PanelFrame>
      <CustomersTable
        peek={tTools.panel}
        list={list}
        query={query}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}

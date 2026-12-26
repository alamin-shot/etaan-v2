import { ParcelsTable } from "./ParcelsTable";
import { FilterBar } from "@/components/shared/admin/list";
import { PARCEL_STATES } from "@/constants/admin/delivery";
import { parcelsHref } from "@/lib/admin/delivery/delivery-href";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { courierOptions } from "@/lib/admin/orders/courier-options";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  parcelListSchema,
  parcelQuerySchema,
} from "@/validations/api/admin/courier-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Filters and rows for the URL.
export async function ParcelsData({ searchParams }: SearchViewProps) {
  const params = await searchParams;
  const query = parseListParams(parcelQuerySchema, params);
  const tools = await listTools("parcels", params);
  const admin = await getDictionary("admin");
  const [, t, couriers, result] = await Promise.all([
    requirePermission("couriers.view", parcelsHref(query, query.page)),
    getDictionary("adminDelivery"),
    courierOptions(admin, true),
    staffData(
      {
        method: "GET",
        path: "/admin/parcels",
        query: { ...query, ...tools?.query },
      },
      parcelListSchema,
    ),
  ]);
  const p = t.parcels;
  return (
    <>
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: p.q },
          {
            kind: "select",
            name: "courier",
            label: p.courier,
            options: couriers,
          },
          {
            kind: "select",
            name: "state",
            label: p.state,
            options: PARCEL_STATES.map((value) => ({
              value,
              label: t.state[value],
            })),
          },
        ]}
        t={admin.list}
      />
      <ParcelsTable
        list={pageData(result, "Parcels")}
        query={query}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}

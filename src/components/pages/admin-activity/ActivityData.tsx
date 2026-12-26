import { ActivityList } from "./ActivityList";
import {
  FilterBar,
  ListEmpty,
  ListPager,
  ListSummary,
} from "@/components/shared/admin/list";
import { ACTIVITY_PAGE_SIZE } from "@/constants/admin/activity";
import {
  activityHref,
  actorOptions,
  entityOptions,
} from "@/lib/admin/activity/activity-filters";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  activityQuerySchema,
  auditListSchema,
} from "@/validations/api/admin/audit-schemas";
import type { ActivityViewProps } from "@/types/components/pages/admin-activity";

const audit = (query: Record<string, string | number | undefined>) =>
  staffData({ method: "GET", path: "/admin/audit", query }, auditListSchema);

// The entries for the URL, and the last 100 for the names in the staff filter.
export async function ActivityData({ searchParams }: ActivityViewProps) {
  const query = parseListParams(activityQuerySchema, await searchParams);
  const [, t, tActivity, result, recent] = await Promise.all([
    requirePermission("audit.view", activityHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminActivity"),
    audit({ ...query, pageSize: ACTIVITY_PAGE_SIZE }),
    audit({ page: 1, pageSize: 100 }),
  ]);
  const { items, ...list } = pageData(result, "Activity");
  const pages = { ...list, hrefFor: (n: number) => activityHref(query, n) };
  const known = [...items, ...(recent.ok ? recent.data.items : [])];
  return (
    <>
      <FilterBar
        filters={[
          {
            kind: "select",
            name: "entity",
            label: tActivity.filters.entity,
            options: entityOptions(tActivity),
          },
          {
            kind: "select",
            name: "actor",
            label: tActivity.filters.actor,
            options: actorOptions(known),
          },
        ]}
        t={t.list}
      />
      <ListSummary {...list} t={t.list} />
      {items.length ? (
        <ActivityList entries={items} t={t} tActivity={tActivity} />
      ) : (
        <ListEmpty text={tActivity.empty} />
      )}
      <ListPager {...pages} t={t.list} />
    </>
  );
}

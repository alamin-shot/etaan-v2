import {
  AUDIT_ENTITIES,
  AUDIT_MODULE_ENTITIES,
} from "@/constants/admin/activity";
import { listSearch } from "@/lib/admin/list/list-search";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import type { ActivityQuery, AuditEntry } from "@/types/api/admin/overview";
import type {
  AdminActivityText,
  FieldNames,
} from "@/types/components/pages/admin-activity";
import type { FilterOption } from "@/types/components/shared/admin-filters";

export const activityHref = (query: Partial<ActivityQuery>, page = 1) =>
  `/admin/activity${listSearch(query, page)}` as const;

// The kinds to choose from; those of a part that is off are left out.
export function entityOptions({ entities }: AdminActivityText): FilterOption[] {
  const names: FieldNames = entities;
  const kinds = Object.entries(AUDIT_MODULE_ENTITIES)
    .filter(([, part]) => isModuleOn(part))
    .map(([kind]) => kind);
  return [...AUDIT_ENTITIES, ...kinds].map((value) => ({
    value,
    label: names[value] ?? value,
  }));
}

// Everyone who appears in these entries, by name: the history itself says who works here.
export function actorOptions(entries: readonly AuditEntry[]): FilterOption[] {
  const names = new Map(entries.map(({ actor }) => [actor.id, actor.name]));
  return [...names]
    .map(([value, label]) => ({ value, label }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

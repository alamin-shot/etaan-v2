import { writeAudit } from "@/mocks/admin/audit/store";
import type { AuditEntry } from "@/types/api/admin/overview";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MockCategory } from "@/types/mocks/catalog";
import type { MockStore } from "@/types/mocks/store";

const FIELDS = [
  "id",
  "name",
  "description",
  "seoTitle",
  "seoDescription",
  "hidden",
] as const;

const text = (value: unknown) =>
  value === undefined ? null : String(value).slice(0, 200);

// One audit entry per category action (D-150, L3): changed fields, before → after.
export function auditCategory(
  store: MockStore,
  request: DataSourceRequest,
  actor: AuditEntry["actor"],
  action: AuditEntry["action"],
  category: MockCategory,
  before?: MockCategory,
  extra: AuditEntry["changes"] = [],
) {
  const changes = before
    ? FIELDS.filter((f) => text(before[f]) !== text(category[f])).map(
        (field) => ({
          field: field === "id" ? "path" : field,
          before: text(before[field]),
          after: text(category[field]),
        }),
      )
    : [];
  return writeAudit(store, {
    actor: { id: actor.id, name: actor.name, role: actor.role },
    action,
    entity: { type: "category", id: category.id, label: category.name },
    changes: [...changes, ...extra],
    ip: request.headers?.["x-client-ip"] ?? null,
    userAgent: null,
  });
}

import { writeAudit } from "@/mocks/admin/audit/store";
import type { AuditEntry } from "@/types/api/admin/overview";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockStore } from "@/types/mocks/store";

const FIELDS = [
  "name",
  "slug",
  "description",
  "status",
  "categories",
  "productType",
  "fit",
  "season",
  "colours",
  "sizes",
  "price",
  "compareAtPrice",
  "seoTitle",
  "seoDescription",
] as const;

const text = (value: unknown) =>
  value === undefined
    ? null
    : (Array.isArray(value) ? value.join(", ") : String(value)).slice(0, 200);

// One audit entry for an editor action (D-150): the fields that changed, before → after.
export function auditProduct(
  store: MockStore,
  request: DataSourceRequest,
  actor: AuditEntry["actor"],
  action: AuditEntry["action"],
  product: MockProduct,
  before?: MockProduct,
) {
  const changes = before
    ? FIELDS.filter((f) => text(before[f]) !== text(product[f])).map(
        (field) => ({
          field,
          before: text(before[field]),
          after: text(product[field]),
        }),
      )
    : [];
  return writeAudit(store, {
    actor: { id: actor.id, name: actor.name, role: actor.role },
    action,
    entity: { type: "product", id: product.id, label: product.name },
    changes,
    ip: request.headers?.["x-client-ip"] ?? null,
    userAgent: null,
  });
}

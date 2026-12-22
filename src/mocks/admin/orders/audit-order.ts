import { writeAudit } from "@/mocks/admin/audit/store";
import type { AuditEntry } from "@/types/api/admin/overview";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MockOrder } from "@/types/mocks/checkout";
import type { MockStore } from "@/types/mocks/store";

// One audit entry for a staff action on an order (D-150). Never the customer's name, phone or
// address: for a correction only which fields changed.
export const auditOrder = (
  store: MockStore,
  request: DataSourceRequest,
  actor: AuditEntry["actor"],
  action: AuditEntry["action"],
  order: Pick<MockOrder, "id" | "number">,
  changes: AuditEntry["changes"] = [],
) =>
  writeAudit(store, {
    actor: { id: actor.id, name: actor.name, role: actor.role },
    action,
    entity: { type: "order", id: order.id, label: `Order ${order.number}` },
    changes,
    ip: request.headers?.["x-client-ip"] ?? null,
    userAgent: null,
  });

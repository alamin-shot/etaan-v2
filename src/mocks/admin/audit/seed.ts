import { demoOrders } from "@/mocks/admin/orders/demo-orders";
import { findStaffById } from "@/mocks/admin/staff/helpers";
import type { AuditEntry } from "@/types/api/admin/overview";

const HOUR_MS = 60 * 60 * 1000;

// Sample entries, timed relative to now: the demo always shows recent activity.
const SAMPLES = [
  {
    staff: "stf_catalog",
    action: "updated",
    type: "product",
    label: "Linen Kurta",
    field: "price",
    before: "৳2,450",
    after: "৳2,250",
  },
  {
    staff: "stf_orders",
    action: "changedStatus",
    type: "order",
    label: "",
    field: "status",
    before: "Confirmed",
    after: "Shipped",
  },
  {
    staff: "stf_content",
    action: "created",
    type: "banner",
    label: "Winter collection",
    field: null,
    before: null,
    after: null,
  },
  {
    staff: "stf_catalog",
    action: "updated",
    type: "inventory",
    label: "Denim Jacket · M",
    field: "stock",
    before: "4",
    after: "16",
  },
  {
    staff: "stf_support",
    action: "changedStatus",
    type: "return",
    label: "Return #R-2207",
    field: "status",
    before: "Requested",
    after: "Approved",
  },
] as const;

export function seedAudit(now: Date): AuditEntry[] {
  const shipped = demoOrders(now).find(
    (order) => order.status.delivery === "shipped",
  );
  return SAMPLES.flatMap((sample, index) => {
    const staff = findStaffById(sample.staff);
    if (!staff) return [];
    const isOrder = sample.type === "order";
    const entry: AuditEntry = {
      id: `aud_seed_${index + 1}`,
      at: new Date(now.getTime() - (index + 1) * 3 * HOUR_MS).toISOString(),
      actor: { id: staff.id, name: staff.name, role: staff.role },
      action: sample.action,
      entity: {
        type: sample.type,
        id: isOrder && shipped ? shipped.id : `seed-${index + 1}`,
        label: isOrder ? `Order ${shipped?.number ?? ""}` : sample.label,
      },
      changes: sample.field
        ? [{ field: sample.field, before: sample.before, after: sample.after }]
        : [],
      ip: null,
      userAgent: null,
    };
    return [entry];
  });
}

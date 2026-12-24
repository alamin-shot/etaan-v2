import { AuditTimeline } from "./AuditTimeline";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { auditListSchema } from "@/validations/api/admin/audit-schemas";
import type { ItemHistoryProps } from "@/types/components/shared/admin";

// The audit entries of one product or order: their own request, so the page never waits for them.
// The parent shows this only to roles with audit.view (the backend checks again).
export async function ItemHistory({ entityId }: ItemHistoryProps) {
  const [audit, t] = await Promise.all([
    staffData(
      {
        method: "GET",
        path: "/admin/audit",
        query: { entityId, pageSize: 50 },
      },
      auditListSchema,
    ),
    getDictionary("admin"),
  ]);
  if (!audit.ok) {
    return (
      <p role="alert" className="p-5 text-sm text-danger">
        {t.overview.loadFailed}
      </p>
    );
  }
  return <AuditTimeline entries={audit.data.items} empty={t.noChanges} t={t} />;
}

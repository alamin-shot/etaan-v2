import { AuditTimeline } from "@/components/shared/admin";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { auditListSchema } from "@/validations/api/admin/audit-schemas";
import type { ProductHistoryProps } from "@/types/components/pages/admin-product-editor";

// The History tab's rows: their own request, so the form never waits for them. The parent shows
// this only to roles with audit.view (the backend checks again).
export async function ProductHistory({ productId }: ProductHistoryProps) {
  const [audit, t] = await Promise.all([
    staffData(
      {
        method: "GET",
        path: "/admin/audit",
        query: { entityId: productId, pageSize: 50 },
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
  return <AuditTimeline entries={audit.data.items} t={t} />;
}

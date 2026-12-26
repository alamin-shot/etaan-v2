import { ReturnSteps } from "./actions/ReturnSteps";
import { ReturnInfo } from "./sections/ReturnInfo";
import { ReturnItems } from "./sections/ReturnItems";
import { ReturnRefund } from "./sections/ReturnRefund";
import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { ReturnStatus } from "@/components/shared/admin/returns/ReturnStatus";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { returnHref, returnsHref } from "@/lib/admin/returns/returns-href";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { returnSchema } from "@/validations/api/admin/return-schemas";
import type { ReturnViewProps } from "@/types/components/pages/admin-return";

// /admin/returns/{id}: what comes back, the next step, and the refund (BACKEND-ADMIN §6).
export async function ReturnView({ params }: ReturnViewProps) {
  const { id } = await params;
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("returns.view", returnHref(id)),
    getDictionary("admin"),
    getDictionary("adminReturns"),
    staffData({ method: "GET", path: `/admin/returns/${id}` }, returnSchema),
  ]);
  const item = pageData(result, "Return");
  const section = { item, admin, t };
  return (
    <div className="flex flex-col gap-6">
      <EditorTitle
        backHref={returnsHref({})}
        backLabel={t.back}
        title={`${t.kind[item.kind]} ${item.number}`}
      >
        <ReturnStatus status={item.status} t={t} />
      </EditorTitle>
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-6 xl:order-2">
          <ReturnSteps
            item={item}
            permissions={staff.permissions}
            t={t}
            ui={uiText(admin)}
          />
          <ReturnInfo {...section} />
        </div>
        <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
          <ReturnItems {...section} />
          {item.refund ? <ReturnRefund {...section} /> : null}
        </div>
      </div>
    </div>
  );
}

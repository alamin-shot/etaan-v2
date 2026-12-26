import { PurchaseForm } from "./PurchaseForm";
import { PurchaseSteps } from "./PurchaseSteps";
import { PurchaseStatus } from "@/components/pages/admin-purchases/list/PurchaseStatus";
import { pageData } from "@/lib/admin/page-data";
import { toPurchaseForm } from "@/lib/admin/purchasing/purchase-form";
import { purchaseHref } from "@/lib/admin/purchasing/purchasing-href";
import { purchaseTexts } from "@/lib/admin/purchasing/purchase-texts";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { formatFullTime } from "@/lib/date/format-full-time";
import { fill } from "@/lib/text/fill";
import { purchaseSchema } from "@/validations/api/admin/purchase-schemas";
import type { ItemViewProps } from "@/types/components/shared/admin-page";

// A received or cancelled purchase can only be read.
export async function PurchaseData({ params }: ItemViewProps) {
  const { id } = await params;
  const [staff, texts, result] = await Promise.all([
    requirePermission("purchases.view", purchaseHref(id)),
    purchaseTexts(),
    staffData(
      { method: "GET", path: `/admin/purchases/${id}` },
      purchaseSchema,
    ),
  ]);
  const purchase = pageData(result, "Purchase");
  const { number, version, pieces, status, received, supplier } = purchase;
  const { t, ui, suppliers } = texts;
  const canEdit = staff.permissions.includes("purchases.edit");
  const open = status === "draft";
  const known = suppliers.some(({ value }) => value === supplier.id);
  const own = { value: supplier.id, label: supplier.name };
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <p className="text-lg font-bold">{number}</p>
          <PurchaseStatus status={status} t={t} />
        </div>
        {open && canEdit ? (
          <PurchaseSteps purchase={{ id, version, pieces }} t={t} ui={ui} />
        ) : null}
      </div>
      {received || status === "cancelled" ? (
        <p className="text-sm">
          {received
            ? fill(t.form.received, {
                date: formatFullTime(received.at),
                name: received.by,
              })
            : t.form.cancelled}
        </p>
      ) : null}
      <PurchaseForm
        key={status}
        purchase={{ id, version }}
        initial={toPurchaseForm(purchase)}
        canSave={open && canEdit}
        {...texts}
        suppliers={known ? suppliers : [own, ...suppliers]}
      />
    </>
  );
}

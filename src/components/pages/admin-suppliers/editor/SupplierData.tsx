import { SupplierFacts } from "./SupplierFacts";
import { SupplierForm } from "./SupplierForm";
import { PurchasesTable } from "@/components/pages/admin-purchases";
import { Button } from "@/components/ui/button";
import { pageData } from "@/lib/admin/page-data";
import {
  purchaseNewHref,
  supplierHref,
} from "@/lib/admin/purchasing/purchasing-href";
import { toSupplierForm } from "@/lib/admin/purchasing/supplier-form";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { supplierSchema } from "@/validations/api/admin/supplier-schemas";
import type { ItemViewProps } from "@/types/components/shared/admin-page";

export async function SupplierData({ params }: ItemViewProps) {
  const { id } = await params;
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("purchases.view", supplierHref(id)),
    getDictionary("admin"),
    getDictionary("adminPurchasing"),
    staffData(
      { method: "GET", path: `/admin/suppliers/${id}` },
      supplierSchema,
    ),
  ]);
  const supplier = pageData(result, "Supplier");
  const { version, active, name, recent } = supplier;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg font-bold">{name}</p>
        {active && staff.permissions.includes("purchases.create") ? (
          <Button href={purchaseNewHref(id)} prefetch={false} size="sm">
            {t.suppliers.buy}
          </Button>
        ) : null}
      </div>
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
        <SupplierForm
          supplier={{ id, version }}
          initial={toSupplierForm(supplier)}
          canSave={staff.permissions.includes("purchases.edit")}
          t={t}
          ui={uiText(admin)}
        />
        <SupplierFacts supplier={supplier} admin={admin} t={t} />
      </div>
      <PurchasesTable rows={recent} admin={admin} t={t} />
    </>
  );
}

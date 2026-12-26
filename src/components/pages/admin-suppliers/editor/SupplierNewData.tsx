import { SupplierForm } from "./SupplierForm";
import { EMPTY_SUPPLIER } from "@/lib/admin/purchasing/supplier-form";
import { requirePermission } from "@/lib/admin/require-permission";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// The empty form, for roles that may add one.
export async function SupplierNewData() {
  const [, admin, t] = await Promise.all([
    requirePermission("purchases.create", "/admin/suppliers/new"),
    getDictionary("admin"),
    getDictionary("adminPurchasing"),
  ]);
  return (
    <SupplierForm
      supplier={null}
      initial={EMPTY_SUPPLIER}
      canSave
      t={t}
      ui={uiText(admin)}
    />
  );
}

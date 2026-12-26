import { InvoiceForm } from "./forms/InvoiceForm";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { settingsSchema } from "@/validations/api/admin/settings-schemas";

const NONE = { bin: "", vatPercent: null, version: 1 };

// BIN and VAT for new invoices.
export async function InvoiceData() {
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("settings.view", "/admin/settings/invoice"),
    getDictionary("admin"),
    getDictionary("adminBilling"),
    staffData({ method: "GET", path: "/admin/settings" }, settingsSchema),
  ]);
  return (
    <InvoiceForm
      invoice={pageData(result, "Settings").invoice ?? NONE}
      canSave={staff.permissions.includes("settings.edit")}
      t={t}
      ui={uiText(admin)}
    />
  );
}

import { StockCountForm } from "./StockCountForm";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";

export async function StockCountData() {
  const [, admin, t, options] = await Promise.all([
    requirePermission("inventory.edit", "/admin/stock/count"),
    getDictionary("admin"),
    getDictionary("adminPurchasing"),
    staffData(
      { method: "GET", path: "/admin/products/options" },
      productOptionsSchema,
    ),
  ]);
  return (
    <StockCountForm
      colours={options.ok ? options.data.colours : []}
      picker={admin.picker}
      t={t}
      ui={uiText(admin)}
    />
  );
}

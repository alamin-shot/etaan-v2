import "server-only";

import { calendarLabels } from "@/lib/admin/calendar-labels";
import { supplierOptions } from "@/lib/admin/purchasing/supplier-options";
import { quickAdd } from "@/lib/admin/quick-add/quick-add-setup";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";

// Texts and choices every purchase form needs.
export async function purchaseTexts() {
  const [admin, t, suppliers, addSupplier, options] = await Promise.all([
    getDictionary("admin"),
    getDictionary("adminPurchasing"),
    supplierOptions(),
    quickAdd("supplier"),
    staffData(
      { method: "GET", path: "/admin/products/options" },
      productOptionsSchema,
    ),
  ]);
  return {
    suppliers,
    addSupplier,
    colours: options.ok ? options.data.colours : [],
    picker: admin.picker,
    calendar: calendarLabels(admin),
    t,
    ui: uiText(admin),
  };
}

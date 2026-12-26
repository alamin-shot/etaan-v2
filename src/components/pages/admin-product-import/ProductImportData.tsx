import { ImportGuide } from "./ImportGuide";
import { ImportTool } from "./ImportTool";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";

// The shop's categories, types, colours and sizes, which the file is checked against.
export async function ProductImportData() {
  const [, admin, { import: t }, options] = await Promise.all([
    requirePermission("products.create", "/admin/products/import"),
    getDictionary("admin"),
    getDictionary("adminProductTools"),
    staffData(
      { method: "GET", path: "/admin/products/options" },
      productOptionsSchema,
    ),
  ]);
  return (
    <>
      <ImportTool
        options={pageData(options, "Options")}
        t={t}
        ui={uiText(admin)}
      />
      <ImportGuide t={t.guide} />
    </>
  );
}

import { ProductChangesTable } from "./ProductChangesTable";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { changeListSchema } from "@/validations/api/admin/product-change-schemas";

export async function ProductChangesData() {
  const path = "/admin/products/changes";
  const [, admin, t, result] = await Promise.all([
    requirePermission("products.approve", path),
    getDictionary("admin"),
    getDictionary("adminProductChanges"),
    staffData({ method: "GET", path }, changeListSchema),
  ]);
  const { items } = pageData(result, "Product changes");
  return <ProductChangesTable items={items} admin={admin} t={t} />;
}

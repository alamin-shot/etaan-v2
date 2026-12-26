import { notFound } from "next/navigation";

import { ArrangeForm } from "./ArrangeForm";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  arrangeSchema,
  categoryPathSchema,
} from "@/validations/api/admin/arrange-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

export async function ArrangeData({ searchParams }: SearchViewProps) {
  const asked = categoryPathSchema.safeParse((await searchParams).category);
  if (!asked.success) notFound();
  const category = asked.data;
  const path = "/admin/products/arrange";
  const [staff, admin, { arrange: t }, result] = await Promise.all([
    requirePermission("categories.view", `${path}?category=${category}`),
    getDictionary("admin"),
    getDictionary("adminProductTools"),
    staffData({ method: "GET", path, query: { category } }, arrangeSchema),
  ]);
  return (
    <ArrangeForm
      saved={pageData(result, "Order of products")}
      canSave={staff.permissions.includes("categories.edit")}
      picker={admin.picker}
      t={t}
      ui={uiText(admin)}
    />
  );
}

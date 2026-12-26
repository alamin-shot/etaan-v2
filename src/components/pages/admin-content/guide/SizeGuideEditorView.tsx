import { notFound } from "next/navigation";

import { SizeGuideForm } from "./SizeGuideForm";
import { ContentFrame } from "@/components/pages/admin-content/ContentFrame";
import { guideCategories } from "@/lib/admin/content/guide-categories";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { isSlug } from "@/lib/catalog/is-slug";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminSizeGuideSchema } from "@/validations/api/admin/content-schemas";
import type { SizeGuideParams } from "@/types/components/pages/admin-content-page";

// /admin/content/size-guides/{id}: names, how to measure, and the numbers.
export async function SizeGuideEditorView({ params }: SizeGuideParams) {
  const { id } = await params;
  if (!isSlug(id)) notFound();
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("content.view", `/admin/content/size-guides/${id}`),
    getDictionary("admin"),
    getDictionary("adminContent"),
    staffData(
      { method: "GET", path: `/admin/content/size-guides/${id}` },
      adminSizeGuideSchema,
    ),
  ]);
  const saved = pageData(result, "Size guide");
  return (
    <ContentFrame
      title={saved.title}
      description={t.guide.subtitle}
      shopHref="/size-guide"
    >
      <SizeGuideForm
        saved={saved}
        categories={await guideCategories(saved)}
        canSave={staff.permissions.includes("content.edit")}
        t={t}
        ui={uiText(admin)}
      />
    </ContentFrame>
  );
}

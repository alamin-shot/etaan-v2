import { notFound } from "next/navigation";

import { PageSeoForm } from "./PageSeoForm";
import { publicEnv } from "@/config/env-public";
import { siteConfig } from "@/config/site/site";
import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { requirePermission } from "@/lib/admin/require-permission";
import { pageSeoHref, seoPagePath } from "@/lib/admin/seo/page-seo-href";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { displayUrl } from "@/lib/seo/display-url";
import { pageSeoDefaults } from "@/lib/seo/page-seo/page-seo-defaults";
import {
  adminPageSeoSchema,
  seoPageIdSchema,
} from "@/validations/api/admin/page-seo-schemas";
import type { PageSeoEditorViewProps } from "@/types/components/pages/admin-seo";

// One page's search text (L4, D-278): saved text, the page's own text and the permission check
// load side by side (a refusal wins); the form is one client leaf.
export async function PageSeoEditorView({ params }: PageSeoEditorViewProps) {
  const id = seoPageIdSchema.safeParse((await params).page);
  if (!id.success) notFound();
  const type = id.data === "home" ? "home" : "page";
  const [staff, t, page, defaults] = await Promise.all([
    requirePermission("seo.view", pageSeoHref(id.data)),
    getDictionary("admin"),
    staffData(
      { method: "GET", path: `/admin/seo/pages/${type}/${id.data}` },
      adminPageSeoSchema,
    ),
    pageSeoDefaults(id.data),
  ]);
  if (!page.ok) throw new Error(`Page SEO failed: ${page.error.code}`);
  if (!defaults) throw new Error(`Page ${id.data} has no text`);
  const e = t.seo.editor;
  const path = seoPagePath(id.data);
  return (
    <div className="flex max-w-3xl flex-col gap-5">
      <EditorTitle
        backHref="/admin/seo"
        backLabel={e.back}
        title={t.seo.names[id.data]}
      />
      <PageSeoForm
        page={page.data}
        defaults={defaults}
        siteName={siteConfig.name}
        url={displayUrl(publicEnv.NEXT_PUBLIC_SITE_URL, path)}
        canSave={staff.permissions.includes("seo.edit")}
        t={t}
      />
    </div>
  );
}

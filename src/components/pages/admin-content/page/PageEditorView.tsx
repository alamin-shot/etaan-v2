import { notFound } from "next/navigation";

import { PageForm } from "./PageForm";
import { ContentFrame } from "@/components/pages/admin-content/ContentFrame";
import { LEGAL_PAGES } from "@/constants/admin/content";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { isContentPage } from "@/lib/content/is-content-page";
import { isShopPage } from "@/lib/content/is-shop-page";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminContentPageSchema } from "@/validations/api/admin/content-schemas";
import type { ContentPageParams } from "@/types/components/pages/admin-content-page";

// /admin/content/pages/{page}: one of the seven information pages, or one staff added.
export async function PageEditorView({ params }: ContentPageParams) {
  const { page } = await params;
  if (!isShopPage(page)) notFound();
  const [staff, admin, t, result] = await Promise.all([
    requirePermission("content.view", `/admin/content/pages/${page}`),
    getDictionary("admin"),
    getDictionary("adminContent"),
    staffData(
      { method: "GET", path: `/admin/content/pages/${page}` },
      adminContentPageSchema,
    ),
  ]);
  const saved = pageData(result, "Page");
  return (
    <ContentFrame
      title={isContentPage(page) ? t.pages[page] : saved.title}
      description={t.page.subtitle}
      shopHref={saved.hidden ? null : `/${page}`}
    >
      <PageForm
        saved={saved}
        withFaq={page === "faq" || Boolean(saved.faq?.length)}
        info={LEGAL_PAGES.some((slug) => slug === page) ? t.page.legal : null}
        canSave={staff.permissions.includes("content.edit")}
        t={t}
        ui={uiText(admin)}
      />
    </ContentFrame>
  );
}

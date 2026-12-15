import { ContentSections } from "@/components/shared/content-sections";
import { JsonLd } from "@/components/shared/json-ld";
import { categoryBreadcrumbs } from "@/lib/catalog/category-breadcrumbs";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { breadcrumbListJsonLd } from "@/lib/seo/json-ld/breadcrumb-list";
import type { LandingViewProps } from "@/types/components/pages/category";

// Audience landing (/c/men, D-135): that audience's own "home" of content sections, like the
// reference's audience tabs. The category name is the h1 (visually hidden: the hero carries the look).
export async function LandingView({ category }: LandingViewProps) {
  const t = await getDictionary("catalog");
  const sections = category.content?.sections ?? [];
  return (
    <>
      <JsonLd
        data={breadcrumbListJsonLd(categoryBreadcrumbs(category, t.home))}
      />
      <h1 className="sr-only">{category.category.name}</h1>
      <ContentSections sections={sections} heroHeading="h2" />
    </>
  );
}

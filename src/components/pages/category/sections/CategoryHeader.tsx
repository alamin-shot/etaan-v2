import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { categoryBreadcrumbs } from "@/lib/catalog/category-breadcrumbs";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { breadcrumbListJsonLd } from "@/lib/seo/json-ld/breadcrumb-list";
import type { CategoryHeaderProps } from "@/types/components/pages/category";

// Breadcrumb and the density/filter toolbar on one row (reference §4, §17.5); on narrow screens the
// toolbar wraps below instead of squeezing the breadcrumb. Then the h1.
export async function CategoryHeader({
  category,
  locale,
  toolbar,
}: CategoryHeaderProps) {
  const t = await getDictionary(locale, "catalog");
  const crumbs = categoryBreadcrumbs(category, locale, t.home);
  return (
    <header className="flex flex-col gap-3">
      <JsonLd data={breadcrumbListJsonLd(crumbs)} />
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <Breadcrumbs label={t.breadcrumb} items={crumbs} />
        {toolbar}
      </div>
      <h1 className="text-2xl font-bold caps">{category.category.name}</h1>
    </header>
  );
}

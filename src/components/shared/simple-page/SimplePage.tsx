import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { breadcrumbListJsonLd } from "@/lib/seo/json-ld/breadcrumb-list";
import type { SimplePageProps } from "@/types/components/shared/simple-page";

// Frame of a page directly under Home: "HOME / TITLE" (+ BreadcrumbList), the h1, then the content.
export async function SimplePage({ title, locale, children }: SimplePageProps) {
  const t = await getDictionary(locale, "catalog");
  const crumbs = [
    { label: t.home, href: `/${locale}` as const },
    { label: title },
  ];
  return (
    <div className="mx-auto flex max-w-page flex-col gap-4 px-gutter pt-4 pb-section">
      <JsonLd data={breadcrumbListJsonLd(crumbs)} />
      <div className="flex min-h-11 items-center">
        <Breadcrumbs label={t.breadcrumb} items={crumbs} />
      </div>
      <h1 className="text-2xl font-bold caps">{title}</h1>
      {children}
    </div>
  );
}

import { Suspense } from "react";
import { CategoryHeader } from "./sections/CategoryHeader";
import { SubCategoryTabs } from "./sections/SubCategoryTabs";
import { ListingResults, ListingToolbar } from "@/components/shared/listing";
import { ProductGridSkeleton } from "@/components/shared/skeleton";
import { CATEGORY_DEFAULT_SORT } from "@/constants/catalog/listing";
import { CATEGORY_SORTS } from "@/constants/catalog/product-sorts";
import { listingLabels } from "@/lib/catalog/listing-labels";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { CategoryPageViewProps } from "@/types/components/pages/category";
import type { ListingScope } from "@/types/components/shared/listing";

// Category listing: a static shell (breadcrumb, h1, sub-category tabs) and two URL-reading parts in
// Suspense (toolbar, results), so the shell is prerendered and filters stream in (D-067).
export async function CategoryPageView({
  category,
  locale,
  searchParams,
}: CategoryPageViewProps) {
  const [t, common] = await Promise.all([
    getDictionary(locale, "catalog"),
    getDictionary(locale, "common"),
  ]);
  const scope: ListingScope = {
    locale,
    defaultSort: CATEGORY_DEFAULT_SORT,
    sorts: CATEGORY_SORTS,
  };
  const path = category.category.path.join("/");
  return (
    <div className="mx-auto flex max-w-page flex-col gap-4 px-gutter pt-4 pb-section">
      <CategoryHeader
        category={category}
        locale={locale}
        toolbar={
          <ListingToolbar
            {...scope}
            facets={category.facets}
            labels={listingLabels(t, common)}
          />
        }
      />
      <SubCategoryTabs category={category} locale={locale} />
      <Suspense fallback={<ProductGridSkeleton count={8} />}>
        <ListingResults
          {...scope}
          searchParams={searchParams}
          facets={category.facets}
          category={path}
          basePath={`/${locale}/c/${path}`}
          listName={category.category.name}
        />
      </Suspense>
    </div>
  );
}

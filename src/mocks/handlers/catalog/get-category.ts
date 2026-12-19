import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { landingSections } from "@/mocks/data/content/landing";
import { buildFacets } from "@/mocks/helpers/build-facets";
import { categoryProducts } from "@/mocks/helpers/category-products";
import {
  breadcrumbsOf,
  childrenOf,
  findCategory,
  toCategorySummary,
} from "@/mocks/helpers/find-category";
import { isAudience } from "@/lib/catalog/is-audience";
import { fail, ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/categories/{path...} → category, breadcrumbs, children, facets.
export const getCategory: MockHandler = async (
  _request,
  { params, now, store },
) => {
  const catalog = await loadCatalog(store);
  const category = findCategory(catalog.categories, params.path ?? "");
  if (!category) return fail(404, "NOT_FOUND", "Category not found.");
  return ok({
    category: {
      ...toCategorySummary(category),
      description: category.description,
      ...(category.seoTitle && { seoTitle: category.seoTitle }),
      ...(category.seoDescription && {
        seoDescription: category.seoDescription,
      }),
    },
    breadcrumbs: breadcrumbsOf(catalog.categories, category),
    children: childrenOf(catalog.categories, category.id).map((child) =>
      toCategorySummary(child),
    ),
    facets: buildFacets(categoryProducts(catalog, category, now)),
    ...(isAudience(category.id) && {
      content: { sections: landingSections(category.id) },
    }),
  });
};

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
export const getCategory: MockHandler = (request, { params, now }) => {
  const category = findCategory(params.path ?? "");
  if (!category) return fail(404, "NOT_FOUND", "Category not found.");
  return ok({
    category: {
      ...toCategorySummary(category),
      description: category.description,
    },
    breadcrumbs: breadcrumbsOf(category),
    children: childrenOf(category.id).map((child) => toCategorySummary(child)),
    facets: buildFacets(categoryProducts(category, now)),
    ...(isAudience(category.id) && {
      content: { sections: landingSections(category.id) },
    }),
  });
};

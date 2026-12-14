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
import { validateInput } from "@/mocks/helpers/validate-input";
import { localeQuerySchema } from "@/validations/api/locale-schema";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/categories/{path...}?locale= → category, breadcrumbs, children, facets.
export const getCategory: MockHandler = (request, { params, now }) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { locale } = input.value;
  const category = findCategory(params.path ?? "");
  if (!category) return fail(404, "NOT_FOUND", "Category not found.");
  return ok({
    category: {
      ...toCategorySummary(category, locale),
      description: category.description[locale],
    },
    breadcrumbs: breadcrumbsOf(category, locale),
    children: childrenOf(category.id).map((child) =>
      toCategorySummary(child, locale),
    ),
    facets: buildFacets(categoryProducts(category, now), locale),
    ...(isAudience(category.id) && {
      content: { sections: landingSections(category.id, locale) },
    }),
  });
};

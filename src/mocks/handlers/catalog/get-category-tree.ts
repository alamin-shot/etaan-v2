import { MOCK_CATEGORIES } from "@/mocks/data/catalog/categories";
import { childrenOf, toCategorySummary } from "@/mocks/helpers/find-category";
import { ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { localeQuerySchema } from "@/validations/api/locale-schema";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/categories?locale= → audience → groups/collections → leaves (D-213), then
// shop-wide collections at the top level (D-221).
export const getCategoryTree: MockHandler = (request) => {
  const input = validateInput(localeQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { locale } = input.value;
  const summary = (id: string) =>
    childrenOf(id).map((c) => toCategorySummary(c, locale));
  const tree = MOCK_CATEGORIES.filter((c) => !c.parentId).map((root) => ({
    ...toCategorySummary(root, locale),
    children: childrenOf(root.id).map((child) => ({
      ...toCategorySummary(child, locale),
      children: summary(child.id),
    })),
  }));
  return ok(tree);
};

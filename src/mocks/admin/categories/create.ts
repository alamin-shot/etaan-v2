import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { auditCategory } from "@/mocks/admin/categories/audit-category";
import { pathTaken } from "@/mocks/admin/categories/category-info";
import { toCategoryDetail } from "@/mocks/admin/categories/detail";
import { badChoice } from "@/mocks/admin/products/editor-create";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { updateCategories } from "@/mocks/catalog/save-catalog";
import { MOCK_SIZE_SETS } from "@/mocks/data/catalog/options";
import { findCategory } from "@/mocks/helpers/find-category";
import { fail } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { categoryCreateSchema } from "@/validations/api/admin/category-schemas";
import type { MockCategory } from "@/types/mocks/catalog";
import type { MockHandler } from "@/types/mocks/handler";

export const categorySlugTaken = () =>
  fail(409, "SLUG_TAKEN", "Another category already uses this web address.");

// POST /admin/categories (categories.create, L3, D-268): a shop category under a group, last in
// it, hidden from the menu until staff show it. Its path is "<audience>/<slug>".
export const createAdminCategory: MockHandler = async (request, { store }) => {
  const auth = await requireStaffPermission(
    store,
    request,
    "categories.create",
  );
  if (!auth.ok) return auth.response;
  const input = validateInput(categoryCreateSchema, request.body);
  if (!input.ok) return input.response;
  const { parentId, slug, sizeSet, ...text } = input.value;
  const { categories } = await loadCatalog(store);
  if (findCategory(categories, parentId)?.kind !== "group")
    return badChoice("parentId");
  if (!MOCK_SIZE_SETS[sizeSet]) return badChoice("sizeSet");
  const id = `${parentId.split("/")[0]}/${slug}`;
  const created: MockCategory = {
    id,
    kind: "category",
    parentId,
    sizeSet,
    hidden: true,
    version: 1,
    name: text.name,
    description: text.description,
    seoTitle: text.seoTitle || undefined,
    seoDescription: text.seoDescription || undefined,
  };
  let taken = false;
  const saved = await updateCategories(store, (all) => {
    taken = pathTaken(all, id);
    if (taken) return all;
    const last = all.findLastIndex((c) => c.parentId === parentId);
    const at = last === -1 ? all.length : last + 1;
    return [...all.slice(0, at), created, ...all.slice(at)];
  });
  if (taken) return categorySlugTaken();
  await auditCategory(store, request, auth.staff, "created", created);
  const { all } = await loadCatalog(store);
  return {
    status: 201,
    body: { data: toCategoryDetail(saved, all, created) },
  };
};

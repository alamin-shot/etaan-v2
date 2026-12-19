import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { auditCategory } from "@/mocks/admin/categories/audit-category";
import {
  pathTaken,
  scopeOf,
  slugOf,
  withSlug,
} from "@/mocks/admin/categories/category-info";
import { categorySlugTaken } from "@/mocks/admin/categories/create";
import { toCategoryDetail } from "@/mocks/admin/categories/detail";
import { categoryNotFound } from "@/mocks/admin/categories/read";
import { badChoice } from "@/mocks/admin/products/editor-create";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { updateCategories, updateProducts } from "@/mocks/catalog/save-catalog";
import { findCategory } from "@/mocks/helpers/find-category";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { categoryUpdateSchema } from "@/validations/api/admin/category-schemas";
import type { MockCategory } from "@/types/mocks/catalog";
import type { MockHandler } from "@/types/mocks/handler";

const stale = () =>
  fail(409, "VERSION_CONFLICT", "This category was changed by someone else.");

// PATCH /admin/categories/{path} (categories.edit, L3, D-268). A new slug moves the path: its
// products move along and the old path is kept for the 308. "text" rows keep slug and hidden.
export const updateAdminCategory: MockHandler = async (
  request,
  { store, params },
) => {
  const auth = await requireStaffPermission(store, request, "categories.edit");
  if (!auth.ok) return auth.response;
  const input = validateInput(categoryUpdateSchema, request.body);
  if (!input.ok) return input.response;
  const { slug, hidden, version, ...text } = input.value;
  const { categories } = await loadCatalog(store);
  const before = findCategory(categories, params.path ?? "");
  if (!before) return categoryNotFound();
  if ((before.version ?? 1) !== version) return stale();
  const full = scopeOf(categories, before) === "full";
  if (!full && slug !== slugOf(before.id)) return badChoice("slug");
  if (!full && hidden !== (before.hidden === true)) return badChoice("hidden");
  const id = withSlug(before.id, slug);
  if (id !== before.id && pathTaken(categories, id)) return categorySlugTaken();
  const after: MockCategory = {
    ...before,
    ...text,
    id,
    seoTitle: text.seoTitle || undefined,
    seoDescription: text.seoDescription || undefined,
    hidden: full ? hidden : before.hidden,
    version: version + 1,
    formerIds:
      id === before.id
        ? before.formerIds
        : [...(before.formerIds ?? []), before.id].filter((p) => p !== id),
  };
  const saved = await updateCategories(store, (all) =>
    all.map((c) => (c.id === before.id ? after : c)),
  );
  if (id !== before.id) {
    await updateProducts(store, (all) =>
      all.map((p) =>
        p.categories.includes(before.id)
          ? {
              ...p,
              categories: p.categories.map((c) => (c === before.id ? id : c)),
            }
          : p,
      ),
    );
  }
  await auditCategory(store, request, auth.staff, "updated", after, before);
  const { all } = await loadCatalog(store);
  return ok(toCategoryDetail(saved, all, after));
};

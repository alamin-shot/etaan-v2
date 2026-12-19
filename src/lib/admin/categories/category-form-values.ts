import type {
  AdminCategoryDetail,
  CategoryCreate,
  CategoryUpdate,
} from "@/types/api/admin/categories";
import type { CategoryFormValues } from "@/types/forms/admin-category";

// The category editor's address as staff see it (L3).
export const categoryEditorHref = (path: string) =>
  `/admin/categories/${path}` as const;

export const emptyCategoryForm = (): CategoryFormValues => ({
  parentId: "",
  sizeSet: "",
  name: "",
  slug: "",
  description: "",
  seoTitle: "",
  seoDescription: "",
  shown: false,
});

export const toCategoryForm = (c: AdminCategoryDetail): CategoryFormValues => ({
  parentId: c.parentId ?? "-",
  sizeSet: c.sizeSet ?? "-",
  name: c.name,
  slug: c.slug,
  description: c.description,
  seoTitle: c.seoTitle,
  seoDescription: c.seoDescription,
  shown: !c.hidden,
});

const text = (v: CategoryFormValues) => ({
  name: v.name,
  description: v.description,
  seoTitle: v.seoTitle,
  seoDescription: v.seoDescription,
});

export const toCategoryCreate = (v: CategoryFormValues): CategoryCreate => ({
  ...text(v),
  parentId: v.parentId,
  slug: v.slug,
  sizeSet: v.sizeSet,
});

export const toCategoryUpdate = (
  v: CategoryFormValues,
  version: number,
): CategoryUpdate => ({ ...text(v), slug: v.slug, hidden: !v.shown, version });

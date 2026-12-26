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
  image: null,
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
  image: c.image ?? null,
  shown: !c.hidden,
});

// `withImage`: the backend knows category pictures (BACKEND-ADMIN §9).
const text = (v: CategoryFormValues, withImage: boolean) => ({
  ...(withImage && {
    image: v.image && { mediaId: v.image.mediaId, alt: v.image.alt },
  }),
  name: v.name,
  description: v.description,
  seoTitle: v.seoTitle,
  seoDescription: v.seoDescription,
});

export const toCategoryCreate = (
  v: CategoryFormValues,
  withImage: boolean,
): CategoryCreate => ({
  ...text(v, withImage),
  parentId: v.parentId,
  slug: v.slug,
  sizeSet: v.sizeSet,
});

export const toCategoryUpdate = (
  v: CategoryFormValues,
  version: number,
  withImage: boolean,
): CategoryUpdate => ({
  ...text(v, withImage),
  slug: v.slug,
  hidden: !v.shown,
  version,
});

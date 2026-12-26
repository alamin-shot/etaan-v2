import type { AdminSizeGuide } from "@/types/api/admin/content";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { SizeGuideFormValues } from "@/types/forms/admin-content";

/** `categories`: every category that can have a guide. */
export const toGuideForm = (
  guide: AdminSizeGuide,
  categories: readonly FilterOption[],
): SizeGuideFormValues => ({
  title: guide.title,
  categories: categories.map(({ value }) => ({
    id: value,
    chosen: guide.categoryIds?.includes(value) ?? false,
  })),
  measurements: guide.measurements.map(({ label, howTo }) => ({
    label,
    howTo,
  })),
  sizes: guide.sizes.map(({ label, cm }) => ({
    label,
    cm: cm.map((value) => ({ value: value ? String(value) : "" })),
  })),
});

// The form's texts and numbers in the guide's own frame: what is measured and which sizes exist are
// tied to the products and stay as they are.
export const withGuideValues = (
  guide: AdminSizeGuide,
  form: SizeGuideFormValues,
): AdminSizeGuide => ({
  ...guide,
  title: form.title,
  ...(guide.categoryIds && {
    categoryIds: form.categories
      .filter(({ chosen }) => chosen)
      .map(({ id }) => id),
  }),
  measurements: guide.measurements.map((point, i) => ({
    ...point,
    ...form.measurements[i],
  })),
  sizes: guide.sizes.map((size, i) => ({
    ...size,
    cm: size.cm.map((cm, j) => Number(form.sizes[i]?.cm[j]?.value ?? cm)),
  })),
});

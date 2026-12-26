import type {
  AdminProductDetail,
  ProductEditable,
  StockLine,
} from "@/types/api/admin/products";
import { fromMoment, toMoment } from "@/lib/date/moment";
import { textLines } from "@/lib/text/text-lines";
import type { ProductFormValues } from "@/types/forms/admin-product";

// Saved product → form values (the editable fields only).
export const toFormValues = (p: AdminProductDetail): ProductFormValues => ({
  name: p.name,
  slug: p.slug,
  description: p.description,
  categoryId: p.categoryId,
  ageGroup: p.ageGroup,
  productType: p.productType,
  fit: p.fit,
  season: p.season,
  status: p.status,
  colours: p.colours,
  sizes: p.sizes,
  price: p.price,
  compareAtPrice: p.compareAtPrice,
  photos: p.photos,
  lowStockThreshold: String(p.lowStockThreshold),
  stock: stockFormLines(p.stock),
  details: (p.details ?? []).join("\n"),
  care: (p.care ?? []).join("\n"),
  modelSize: p.modelInfo?.sizeWorn ?? "",
  modelHeight: String(p.modelInfo?.heightCm ?? ""),
  publishAt: toMoment(p.publishAt ?? null),
});

const toDetails = (v: ProductFormValues) => ({
  details: textLines(v.details),
  care: textLines(v.care),
  modelInfo: v.modelSize
    ? { sizeWorn: v.modelSize, heightCm: Number(v.modelHeight) }
    : null,
});

// Saved stock → the grid's text fields.
export const stockFormLines = (lines: StockLine[]) =>
  lines.map((line) => ({ ...line, qty: String(line.qty) }));

// Checked form values → the API body (the price is set by then). Stock goes its own way (L2).
// `knows`: the backend knows details, care and model (BACKEND-ADMIN §9), and planned drafts (§19).
export const toEditable = (
  values: ProductFormValues,
  knows: { details: boolean; planned: boolean },
): ProductEditable => ({
  ...(knows.details && toDetails(values)),
  ...(knows.planned && {
    publishAt: values.status === "draft" ? fromMoment(values.publishAt) : null,
  }),
  name: values.name,
  slug: values.slug,
  description: values.description,
  categoryId: values.categoryId,
  ageGroup: values.ageGroup,
  productType: values.productType,
  fit: values.fit,
  season: values.season,
  status: values.status,
  colours: values.colours,
  sizes: values.sizes,
  price: values.price ?? 0,
  compareAtPrice: values.compareAtPrice,
  // Products have no search texts of their own (D-309); the backend's contract still has both.
  seoTitle: "",
  seoDescription: "",
  lowStockThreshold: Number(values.lowStockThreshold),
  photos: values.photos.map(({ mediaId, colour, alt }) => ({
    mediaId,
    colour,
    alt,
  })),
});

// The editor of one product, as staff see the address (no /admin prefix).
export const productEditorHref = (id: string) =>
  `/admin/products/${id}` as const;

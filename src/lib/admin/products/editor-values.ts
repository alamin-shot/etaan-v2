import type {
  AdminProductDetail,
  ProductEditable,
  StockLine,
} from "@/types/api/admin/products";
import { STOCK_LIMITS } from "@/constants/admin/products";
import type { ProductFormValues } from "@/types/forms/admin-product";

// A new product's empty form (a draft until staff choose otherwise).
export const emptyProductForm = (): ProductFormValues => ({
  name: "",
  slug: "",
  description: "",
  categoryId: "",
  ageGroup: null,
  productType: "",
  fit: null,
  season: null,
  status: "draft",
  colours: [],
  sizes: [],
  price: null,
  compareAtPrice: null,
  seoTitle: "",
  seoDescription: "",
  photos: [],
  lowStockThreshold: String(STOCK_LIMITS.thresholdDefault),
  stock: [],
});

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
  seoTitle: p.seoTitle,
  seoDescription: p.seoDescription,
  photos: p.photos,
  lowStockThreshold: String(p.lowStockThreshold),
  stock: stockFormLines(p.stock),
});

// Saved stock → the grid's text fields.
export const stockFormLines = (lines: StockLine[]) =>
  lines.map((line) => ({ ...line, qty: String(line.qty) }));

// Checked form values → the API body (the price is set by then). Stock goes its own way (L2).
export const toEditable = (values: ProductFormValues): ProductEditable => ({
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
  seoTitle: values.seoTitle,
  seoDescription: values.seoDescription,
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

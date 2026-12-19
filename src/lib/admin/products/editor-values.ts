import type {
  AdminProductDetail,
  ProductEditable,
} from "@/types/api/admin/products";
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
});

// Checked form values → the API body (the schema has made sure the price is set).
export const toEditable = (values: ProductFormValues): ProductEditable => ({
  ...values,
  price: values.price ?? 0,
  photos: values.photos.map(({ mediaId, colour, alt }) => ({
    mediaId,
    colour,
    alt,
  })),
});

// The editor of one product, as staff see the address (no /admin prefix).
export const productEditorHref = (id: string) => `/products/${id}` as const;

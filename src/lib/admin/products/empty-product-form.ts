import { STOCK_LIMITS } from "@/constants/admin/products";
import { toMoment } from "@/lib/date/moment";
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
  photos: [],
  lowStockThreshold: String(STOCK_LIMITS.thresholdDefault),
  stock: [],
  details: "",
  care: "",
  modelSize: "",
  modelHeight: "",
  publishAt: toMoment(null),
});

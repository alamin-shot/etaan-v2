import type { PRODUCT_STATUSES } from "@/constants/catalog/product-status";

export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

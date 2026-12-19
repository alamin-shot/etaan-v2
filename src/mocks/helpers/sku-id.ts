export { skuId } from "@/lib/catalog/sku-id";

// The key of a product's own stock map (MockProduct.stock).
export const stockKey = (colour: string, size: string) => `${colour}|${size}`;

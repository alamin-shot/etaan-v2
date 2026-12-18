// The SKU id the shop and the admin share: product, colour code, size code (D-068).
export const skuId = (productId: string, colour: string, size: string) =>
  `${productId}-${colour}-${size}`;

// The key of a product's own stock map (MockProduct.stock).
export const stockKey = (colour: string, size: string) => `${colour}|${size}`;

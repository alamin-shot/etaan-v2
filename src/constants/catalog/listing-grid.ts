// Grid columns and image `sizes` per density (reference §17.1): mobile 1/2/4, desktop 2/4/6.
export const LISTING_GRID_CLASSES = {
  large: "grid-cols-1 md:grid-cols-2",
  default: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  compact: "grid-cols-4 md:grid-cols-6",
} as const;

export const LISTING_IMAGE_SIZES = {
  large: "(min-width: 768px) 50vw, 100vw",
  default: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
  compact: "(min-width: 768px) 17vw, 25vw",
} as const;

// Cards in the first row on PHONES get eager, high-priority images (LCP), per density. More would take
// the connections the page's scripts need; other visible photos start right after layout (D-222).
export const FIRST_ROW_COUNT = { large: 1, default: 2, compact: 4 } as const;

// Cards after the first screen are laid out, and their photos downloaded, only when they come near.
export const DEFERRED_CARDS_CLASS = "[&>li:nth-child(n+9)]:defer-card";

// The price slider applies after the thumb stops moving for this long.
export const PRICE_DEBOUNCE_MS = 500;

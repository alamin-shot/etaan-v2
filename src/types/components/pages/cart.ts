import type { CartLabels } from "@/types/components/features/cart";

/** `codes`: discount codes are switched on (D-312). */
export type BagContentProps = { labels: CartLabels; codes: boolean };

export type DiscountCodeProps = { applied: boolean; labels: CartLabels };

export type BagLoadFailedProps = { labels: CartLabels; onRetry: () => void };

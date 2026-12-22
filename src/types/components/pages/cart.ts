import type { CartLabels } from "@/types/components/features/cart";

export type BagContentProps = { labels: CartLabels };

export type BagLoadFailedProps = { labels: CartLabels; onRetry: () => void };

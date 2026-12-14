import type { SKELETON_VARIANTS } from "@/constants/ui/variants";

export type SkeletonVariant = (typeof SKELETON_VARIANTS)[number];

export type SkeletonProps = {
  variant?: SkeletonVariant;
  /** Number of text lines (text variant only). */
  lines?: number;
  /** Width and height come from Tailwind classes (no inline styles, §9.3). */
  className?: string;
};

import type { LOADER_VARIANTS } from "@/constants/ui/variants";

export type LoaderVariant = (typeof LOADER_VARIANTS)[number];

export type LoaderProps = {
  variant?: LoaderVariant;
  /** Screen-reader text; pass the translated word. */
  label?: string;
  className?: string;
};

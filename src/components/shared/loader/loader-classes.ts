import type { LoaderVariant } from "@/types/components/ui/loader";

export const loaderWrapperClasses: Record<LoaderVariant, string> = {
  fullscreen:
    "fixed inset-0 z-(--z-loader-overlay) flex items-center justify-center bg-bg",
  section: "flex min-h-64 w-full items-center justify-center",
  inline: "inline-flex items-center align-middle",
};

export const loaderDotClasses: Record<LoaderVariant, string> = {
  fullscreen: "size-2.5 bg-fg",
  section: "size-2 bg-fg",
  inline: "size-1.5 bg-current",
};

export const loaderGapClasses: Record<LoaderVariant, string> = {
  fullscreen: "gap-2",
  section: "gap-1.5",
  inline: "gap-1",
};

// Staggered start for the three dots.
export const loaderDotDelays = [
  "[animation-delay:-320ms]",
  "[animation-delay:-160ms]",
  "[animation-delay:0ms]",
] as const;

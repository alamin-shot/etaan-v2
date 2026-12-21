import type { Size } from "@/types/components/ui/shared";

// Box around text controls; the focus ring is drawn on the box (has-focus-visible) so prefix/suffix sit inside it.
export const controlBoxClasses =
  "flex w-full items-center gap-2 rounded-control border border-border-strong bg-bg text-fg " +
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus " +
  "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50";

export const controlErrorClasses = "border-danger";

export const controlInnerClasses =
  "min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-fg-muted disabled:cursor-not-allowed";

export const controlSizeClasses: Record<Size, string> = {
  sm: "h-9 px-2.5",
  md: "h-11 px-3",
  lg: "h-12 px-4",
};

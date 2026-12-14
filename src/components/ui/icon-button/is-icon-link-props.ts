import type {
  IconButtonAsLinkProps,
  IconButtonProps,
} from "@/types/components/ui/button";

// Narrows the generic IconButton props (TypeScript cannot narrow a generic union by itself).
export function isIconLinkProps<T extends string>(
  props: IconButtonProps<T>,
): props is IconButtonAsLinkProps<T> {
  return props.href !== undefined;
}

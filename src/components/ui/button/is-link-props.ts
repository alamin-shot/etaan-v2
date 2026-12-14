import type {
  ButtonAsLinkProps,
  ButtonProps,
} from "@/types/components/ui/button";

// Narrows the generic Button props (TypeScript cannot narrow a generic union by itself).
export function isLinkProps<T extends string>(
  props: ButtonProps<T>,
): props is ButtonAsLinkProps<T> {
  return props.href !== undefined;
}

import { ButtonLink } from "./ButtonLink";
import { isLinkProps } from "./is-link-props";
import { NativeButton } from "./NativeButton";
import type { ButtonProps } from "@/types/components/ui/button";

// One Button for the whole app (§1A.5). With `href` it renders a Next.js Link.
export function Button<T extends string>(props: ButtonProps<T>) {
  if (isLinkProps(props)) return <ButtonLink {...props} />;
  return <NativeButton {...props} />;
}

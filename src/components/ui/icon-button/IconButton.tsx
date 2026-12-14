import Link from "next/link";

import { IconButtonGlyph } from "./IconButtonGlyph";
import { iconButtonClasses } from "./icon-button-classes";
import { isIconLinkProps } from "./is-icon-link-props";
import type { IconButtonProps } from "@/types/components/ui/button";

// Icon-only button; `label` is required so screen readers can name it. With `href` it is a Link.
export function IconButton<T extends string>(props: IconButtonProps<T>) {
  if (isIconLinkProps(props)) {
    const { label, icon, variant, size, className, ...rest } = props;
    return (
      <Link
        aria-label={label}
        title={label}
        className={iconButtonClasses(variant, size, className)}
        {...rest}
      >
        <IconButtonGlyph>{icon}</IconButtonGlyph>
      </Link>
    );
  }
  const { label, icon, variant, size, className, type, ...rest } = props;
  return (
    <button
      type={type ?? "button"}
      aria-label={label}
      title={label}
      className={iconButtonClasses(variant, size, className)}
      {...rest}
    >
      <IconButtonGlyph>{icon}</IconButtonGlyph>
    </button>
  );
}

import { IconSvg } from "./IconSvg";
import { ICON_SHAPES } from "@/constants/ui/icon-shapes";
import type { IconProps } from "@/types/components/ui/icon";

// Decorative by default (aria-hidden); with `label` it becomes an image with that name (D-196).
export function Icon({ name, ...rest }: IconProps) {
  return <IconSvg shape={ICON_SHAPES[name]} {...rest} />;
}

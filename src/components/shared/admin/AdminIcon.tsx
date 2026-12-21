import { IconSvg } from "@/components/ui/icon/IconSvg";
import { ADMIN_ICON_SHAPES } from "@/constants/admin/icon-shapes";
import { ICON_SHAPES } from "@/constants/ui/icon-shapes";
import type { AdminIconProps } from "@/types/components/shared/admin-icon";

const SHAPES = { ...ICON_SHAPES, ...ADMIN_ICON_SHAPES };

// Icon for admin screens: the shop's set plus the admin's own shapes. Same props as Icon.
export function AdminIcon({ name, ...rest }: AdminIconProps) {
  return <IconSvg shape={SHAPES[name]} {...rest} />;
}

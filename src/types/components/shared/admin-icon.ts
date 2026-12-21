import type { ADMIN_ICON_SHAPES } from "@/constants/admin/icon-shapes";
import type { IconName, IconProps } from "@/types/components/ui/icon";

export type AdminIconName = IconName | keyof typeof ADMIN_ICON_SHAPES;

export type AdminIconProps = Omit<IconProps, "name"> & { name: AdminIconName };

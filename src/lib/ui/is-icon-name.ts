import { ICON_SHAPES } from "@/constants/ui/icon-shapes";
import type { IconName } from "@/types/components/ui/icon";

export function isIconName(value: string): value is IconName {
  return Object.hasOwn(ICON_SHAPES, value);
}

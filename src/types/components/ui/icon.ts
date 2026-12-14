import type { ICON_SHAPES, ICON_SIZES } from "@/constants/ui/icon-shapes";

export type IconName = keyof typeof ICON_SHAPES;

export type IconSize = (typeof ICON_SIZES)[number];

export type IconShape = {
  readonly paths: readonly string[];
  readonly circles?: readonly (readonly [number, number, number])[];
};

export type IconProps = {
  name: IconName;
  size?: IconSize;
  /** Only when the icon stands alone and carries meaning (D-196); otherwise it is hidden. */
  label?: string;
  className?: string;
};

export type IconSvgProps = Omit<IconProps, "name"> & { shape: IconShape };

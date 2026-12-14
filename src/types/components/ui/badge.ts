import type { ReactNode } from "react";

import type { BADGE_VARIANTS } from "@/constants/ui/variants";
import type { Size } from "@/types/components/ui/shared";

export type BadgeVariant = (typeof BADGE_VARIANTS)[number];

export type BadgeProps = {
  variant?: BadgeVariant;
  size?: Exclude<Size, "lg">;
  children: ReactNode;
  className?: string;
};

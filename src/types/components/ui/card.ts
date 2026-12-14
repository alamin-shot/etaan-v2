import type { ElementType, ReactNode } from "react";

import type { CARD_PADDINGS, CARD_VARIANTS } from "@/constants/ui/variants";

export type CardVariant = (typeof CARD_VARIANTS)[number];

export type CardPadding = (typeof CARD_PADDINGS)[number];

export type CardProps = {
  variant?: CardVariant;
  padding?: CardPadding;
  as?: ElementType;
  children: ReactNode;
  className?: string;
};

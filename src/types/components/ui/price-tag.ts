import type { PRICE_TAG_VARIANTS } from "@/constants/ui/variants";
import type { Locale } from "@/types/i18n/locale";

export type PriceTagVariant = (typeof PRICE_TAG_VARIANTS)[number];

export type PriceTagProps = {
  /** Integer poisha (D-029). */
  amount: number;
  /** Earlier price in poisha; shown struck through when higher than `amount`. */
  compareAt?: number;
  locale: Locale;
  variant?: PriceTagVariant;
  /** Translated screen-reader words, needed when `compareAt` is shown. */
  srLabels?: { current: string; original: string };
  className?: string;
};

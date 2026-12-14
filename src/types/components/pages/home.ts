import type { Locale } from "@/types/i18n/locale";

export type HomeContentViewProps = { locale: Locale };

export type FlashSaleStripProps = { locale: Locale };

export type CountdownLabels = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  ended: string;
};

export type FlashSaleCountdownProps = {
  endsAt: string;
  locale: Locale;
  labels: CountdownLabels;
};

export type CountdownUnitProps = {
  /** null until the server time is known: shows "--" in the same box. */
  value: number | null;
  label: string;
  locale: Locale;
  className?: string;
};

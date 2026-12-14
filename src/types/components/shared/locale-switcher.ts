import type { Locale, LocalePath } from "@/types/i18n/locale";

export type LocaleSwitcherProps = {
  /** Translated "Language" label for the group. */
  label: string;
  className?: string;
};

export type LocaleLinksProps = LocaleSwitcherProps & {
  options: LocaleOption[];
};

export type LocaleOption = {
  locale: Locale;
  name: string;
  href: LocalePath;
  current: boolean;
};

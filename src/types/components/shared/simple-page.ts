import type { ReactNode } from "react";

import type { Locale } from "@/types/i18n/locale";

export type SimplePageProps = {
  title: string;
  locale: Locale;
  children: ReactNode;
};

export type JumpLinksProps = {
  /** Name of the navigation, also shown as its heading. */
  label: string;
  items: readonly { id: string; label: string }[];
};

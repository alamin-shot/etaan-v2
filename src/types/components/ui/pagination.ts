import type { ReactNode } from "react";

import type { Route } from "next";
import type { Locale } from "@/types/i18n/locale";
import type { PAGINATION_VARIANTS } from "@/constants/ui/variants";

export type PaginationVariant = (typeof PAGINATION_VARIANTS)[number];

export type PaginationLabels = {
  /** Landmark name, e.g. "Pagination". */
  nav: string;
  previous: string;
  next: string;
  /** e.g. (n) => `Page ${n}` */
  page: (n: number) => string;
  /** simple variant, e.g. (n, total) => `Page ${n} of ${total}` */
  status: (n: number, total: number) => string;
};

export type PaginationProps<T extends string = string> = {
  page: number;
  totalPages: number;
  /** Builds the crawlable link for a page (keeps other params, §13.4). */
  hrefFor: (page: number) => Route<T>;
  labels: PaginationLabels;
  /** Page numbers are shown in this locale's digits, matching the translated names (WCAG 2.5.3). */
  locale: Locale;
  variant?: PaginationVariant;
  className?: string;
};

export type PageStepProps<T extends string = string> = {
  href?: Route<T>;
  label: string;
  children: ReactNode;
};

export type PageNumbersProps<T extends string = string> = Pick<
  PaginationProps<T>,
  "page" | "hrefFor" | "labels" | "locale" | "className"
> & {
  items: readonly (number | "gap")[];
};

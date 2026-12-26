import type { ReactNode } from "react";

export type PrintPageProps = { children: ReactNode };

export type PrintBarProps = {
  backHref: `/admin/${"orders" | "products"}${string}`;
  backLabel: string;
  /** The print button's text; none: there is nothing to print. */
  print?: string;
};

export type PrintButtonProps = { label: string };

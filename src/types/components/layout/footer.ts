import type { Route } from "next";

export type FooterLink<T extends string = string> = {
  href: Route<T>;
  label: string;
};

export type FooterColumnProps<T extends string = string> = {
  title: string;
  links: readonly FooterLink<T>[];
};

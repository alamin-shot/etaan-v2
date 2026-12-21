import type { Route } from "next";

// schema.org objects we publish as JSON-LD (D-040, D-106). Built from our own typed data only.
export type JsonLdThing = {
  "@context"?: "https://schema.org";
  "@type": string;
} & {
  [key: string]: unknown;
};

export type JsonLdProps = { data: JsonLdThing };

export type BreadcrumbEntry<T extends string = string> = {
  label: string;
  href?: Route<T>;
};

export type BreadcrumbsProps<T extends string = string> = {
  /** Name of the breadcrumb navigation for screen readers. */
  label: string;
  /** Home first; the last entry is the current page (no href). */
  items: readonly BreadcrumbEntry<T>[];
  /** "slash" (shop, default) or "chevron" (admin). */
  separator?: "slash" | "chevron";
  className?: string;
};

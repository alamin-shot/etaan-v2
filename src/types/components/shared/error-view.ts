import type { ReactNode } from "react";

export type ErrorViewVariant = "page" | "section";

export type ErrorViewProps = {
  variant?: ErrorViewVariant;
  title: string;
  description?: string;
  /** Usually a Button (retry) or ButtonLink (home); rendered under the text. */
  action?: ReactNode;
  className?: string;
};

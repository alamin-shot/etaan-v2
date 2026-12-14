import type { ReactNode } from "react";

import type { ACCORDION_VARIANTS } from "@/constants/ui/variants";

export type AccordionVariant = (typeof ACCORDION_VARIANTS)[number];

export type AccordionItem = {
  id: string;
  title: string;
  content: ReactNode;
  defaultOpen?: boolean;
};

export type AccordionProps = {
  items: readonly AccordionItem[];
  /** `single` keeps one item open (native exclusive <details name>, older browsers allow several). */
  variant?: AccordionVariant;
  /** Required for `single`: groups the items. */
  name?: string;
  className?: string;
};

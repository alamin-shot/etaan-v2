import type { ReactNode } from "react";

import type { Route } from "next";
import type { TABS_VARIANTS } from "@/constants/ui/variants";

export type TabsVariant = (typeof TABS_VARIANTS)[number];

export type TabItem = {
  id: string;
  label: string;
  /** A short mark after the label ("2 left"). */
  note?: string;
  content: ReactNode;
};

export type TabsProps = {
  /** Name of the tab list for screen readers. */
  label: string;
  items: readonly TabItem[];
  value: string;
  onChange: (id: string) => void;
  variant?: TabsVariant;
  className?: string;
};

export type TabLinkItem<T extends string = string> = {
  id: string;
  label: string;
  href: Route<T>;
};

export type TabLinksProps<T extends string = string> = {
  label: string;
  items: readonly TabLinkItem<T>[];
  /** id of the current tab (from the URL, §13.1). */
  value: string;
  variant?: TabsVariant;
  className?: string;
};

export type SlideDirection = "next" | "prev";

export type TabIndicatorProps = {
  /** Current tab id; the bar moves when it changes. */
  value: string;
};

export type TabsPanelsProps = {
  items: readonly TabItem[];
  value: string;
  baseId: string;
};

export type TabLinksPanelProps = {
  /** Position of the current tab; the content slides left or right when it changes. */
  index: number;
  children: ReactNode;
  className?: string;
};

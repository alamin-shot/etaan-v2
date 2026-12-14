import type { ReactNode } from "react";

import type { Route } from "next";
import type { NavAudience, NavTile } from "@/types/api/content";
import type { TabItem } from "@/types/components/ui/tabs";
import type { Locale } from "@/types/i18n/locale";

export type NavLinkProps<T extends string = string> = {
  href: Route<T>;
  children: ReactNode;
  className?: string;
  /** Language of the link text when it differs from the page (locale switcher). */
  lang?: string;
  hrefLang?: string;
  "aria-current"?: "page";
};

export type HeaderScrollProps = { children: ReactNode };

export type MenuPanelProps = {
  title: string;
  closeLabel: string;
  audiencesLabel: string;
  items: TabItem[];
  children: ReactNode;
};

export type MenuAudienceLinksProps = { audience: NavAudience; locale: Locale };

export type MenuCollectionTilesProps = {
  tiles: readonly NavTile[];
  locale: Locale;
};

export type MenuButtonProps = { label: string };

export type AnnouncementTrackProps = { messages: string[]; copy?: boolean };

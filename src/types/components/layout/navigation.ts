import type { ReactNode } from "react";

import type { Route } from "next";
import type { NavAudience, NavTile } from "@/types/api/content";
import type { TabItem } from "@/types/components/ui/tabs";

export type NavLinkProps<T extends string = string> = {
  href: Route<T>;
  children: ReactNode;
  className?: string;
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

export type MenuAudienceLinksProps = { audience: NavAudience };

export type MenuCollectionTilesProps = {
  tiles: readonly NavTile[];
};

export type MenuButtonProps = { label: string };

export type AnnouncementTrackProps = { messages: string[]; copy?: boolean };

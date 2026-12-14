import type { AudienceId } from "@/types/api/content";

// Returned by useSiteMenu (docs/HOOKS.md).
export type SiteMenu = {
  open: boolean;
  audience: AudienceId;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  /** Accepts the tab id from Tabs; ids that are not audiences are ignored. */
  selectAudience: (id: string) => void;
};

export type HideOnScroll = {
  hidden: boolean;
  /** Shows the header again (keyboard focus moved into it). */
  reveal: () => void;
};

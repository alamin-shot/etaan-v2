import type { DrawerSide } from "@/types/components/ui/overlay";

// The dialog's default centring is replaced so the panel sticks to one edge.
const sheet = "mx-0 mt-auto mb-0 max-h-[85dvh] w-full max-w-full";
const panel = "h-dvh max-h-dvh w-full max-w-[25rem]";

export const drawerSideClasses: Record<DrawerSide, string> = {
  auto: `${sheet} md:my-0 md:mr-0 md:ml-auto md:h-dvh md:max-h-dvh md:max-w-[25rem]`,
  right: `my-0 mr-0 ml-auto ${panel}`,
  left: `my-0 mr-auto ml-0 ${panel}`,
  bottom: sheet,
  // Site menu (D-209): full screen from the left below md, full-width panel from the top from md.
  nav: "my-0 mr-auto ml-0 h-dvh max-h-dvh w-full max-w-full md:mt-0 md:mb-auto md:h-auto md:max-h-[85dvh]",
};

// Inner column: a sheet grows with its content up to 85dvh and scrolls inside; a side panel fills the height.
export const drawerBodyClasses: Record<DrawerSide, string> = {
  auto: "max-h-[inherit] md:h-full",
  left: "h-full",
  right: "h-full",
  bottom: "max-h-[inherit]",
  nav: "h-full md:h-auto md:max-h-[inherit]",
};

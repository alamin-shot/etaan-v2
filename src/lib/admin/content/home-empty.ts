import type { HomeSectionValues } from "@/types/forms/admin-content";

// New, empty parts of the home page form.
export const emptyQuery = (): HomeSectionValues["query"] => ({
  category: "",
  collection: "",
  sort: "newest",
  pageSize: "8",
});

export const emptyTile = (): HomeSectionValues["tiles"][number] => ({
  title: "",
  href: "",
  image: null,
});

export const emptyTab = (): HomeSectionValues["tabs"][number] => ({
  label: "",
  query: emptyQuery(),
});

export const emptySection = (
  type: HomeSectionValues["type"],
  sectionId: string,
): HomeSectionValues => ({
  sectionId,
  type,
  shown: true,
  title: "",
  ctaLabel: "",
  href: "",
  viewAllHref: "",
  desktopImage: null,
  mobileImage: null,
  video: null,
  query: emptyQuery(),
  tiles: type === "tileGrid" ? [emptyTile()] : [],
  tabs: type === "tabbedRail" ? [emptyTab()] : [],
});

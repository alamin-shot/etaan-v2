import { toFormImage } from "@/lib/admin/content/form-image";
import { toHomeSection } from "@/lib/admin/content/home-section";
import type { AdminHome, AdminHomeSection } from "@/types/api/admin/content";
import type {
  HomeFormValues,
  HomeSectionValues,
} from "@/types/forms/admin-content";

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
  query: emptyQuery(),
  tiles: type === "tileGrid" ? [emptyTile()] : [],
  tabs: type === "tabbedRail" ? [emptyTab()] : [],
});

const toQuery = (query: {
  category?: string;
  collection?: string;
  sort: HomeSectionValues["query"]["sort"];
  pageSize: number;
}) => ({
  category: query.category ?? "",
  collection: query.collection ?? "",
  sort: query.sort,
  pageSize: String(query.pageSize),
});

// A saved section → the form's shape, which holds every kind's fields.
function toSectionForm(s: AdminHomeSection): HomeSectionValues {
  const form = {
    ...emptySection(s.type, s.id),
    shown: !s.hidden,
    ...("title" in s && { title: s.title }),
  };
  switch (s.type) {
    case "heroBanner":
    case "promoBanner":
      return {
        ...form,
        href: s.href,
        ctaLabel: s.type === "heroBanner" ? s.ctaLabel : "",
        desktopImage: toFormImage(s.desktopImage),
        mobileImage: toFormImage(s.mobileImage),
      };
    case "tileGrid":
      return {
        ...form,
        tiles: s.tiles.map((tile) => ({
          ...tile,
          image: toFormImage(tile.image),
        })),
      };
    case "tabbedRail":
      return {
        ...form,
        tabs: s.tabs.map((tab) => ({ ...tab, query: toQuery(tab.query) })),
      };
    case "productRail":
      return { ...form, query: toQuery(s.query), viewAllHref: s.viewAllHref };
  }
}

export const toHomeForm = ({ sections }: AdminHome): HomeFormValues => ({
  sections: sections.map(toSectionForm),
});

export const toHome = (values: HomeFormValues, version: number): AdminHome => ({
  version,
  sections: values.sections.map(toHomeSection),
});

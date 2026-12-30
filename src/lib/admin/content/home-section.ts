import { toImage, toImageOrNull } from "@/lib/admin/content/form-image";
import { toSitePath } from "@/lib/content/to-site-path";
import type { AdminHomeWriteSection } from "@/types/api/admin/content";
import type { HomeSectionValues } from "@/types/forms/admin-content";

const toQuery = ({
  category,
  collection,
  sort,
  pageSize,
}: HomeSectionValues["query"]) => ({
  ...(category && { category }),
  ...(collection && { collection }),
  sort,
  pageSize: Number(pageSize),
});

// One checked section of the form → the API's shape of its kind.
// `videos` off: the backend doesn't know the field yet, so it is not sent.
export function toHomeSection(
  s: HomeSectionValues,
  videos: boolean,
): AdminHomeWriteSection {
  const head = { id: s.sectionId, hidden: !s.shown };
  const { type, title } = s;
  const banner = () => ({
    href: toSitePath(s.href),
    desktopImage: toImageOrNull(s.desktopImage),
    mobileImage: toImageOrNull(s.mobileImage),
    ...(videos && {
      video: s.video && { videoId: s.video.videoId, alt: s.video.alt },
    }),
  });
  switch (type) {
    case "heroBanner":
      return { ...head, type, title, ctaLabel: s.ctaLabel, ...banner() };
    case "promoBanner":
      return { ...head, type, ...banner() };
    case "tileGrid":
      return {
        ...head,
        type,
        title,
        tiles: s.tiles.map((tile) => ({
          title: tile.title,
          href: toSitePath(tile.href),
          image: toImage(tile.image),
        })),
      };
    case "tabbedRail":
      return {
        ...head,
        type,
        title,
        tabs: s.tabs.map(({ label, query }) => ({
          label,
          query: toQuery(query),
        })),
      };
    case "productRail":
      return {
        ...head,
        type,
        title,
        query: toQuery(s.query),
        viewAllHref: toSitePath(s.viewAllHref),
      };
  }
}

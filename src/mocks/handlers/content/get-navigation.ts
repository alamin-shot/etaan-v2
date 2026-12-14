import { announcementMessages } from "@/mocks/data/content/announcement";
import { juniorsNavigation } from "@/mocks/data/content/navigation-juniors";
import { menNavigation } from "@/mocks/data/content/navigation-men";
import { womenNavigation } from "@/mocks/data/content/navigation-women";
import { categoryTile } from "@/mocks/helpers/category-tile";
import { pickLocale, text } from "@/mocks/helpers/localize";
import { fail, ok } from "@/mocks/helpers/respond";
import type { Navigation } from "@/types/api/content";
import type { MockHandler } from "@/types/mocks/handler";
import type { MockNavLink } from "@/types/mocks/navigation";
import type { Locale } from "@/types/i18n/locale";

const AUDIENCES = [menNavigation, womenNavigation, juniorsNavigation];

const toLink = (locale: Locale) => (link: MockNavLink) => ({
  label: text(link.label, locale),
  href: link.href,
});

// GET /content/navigation?locale=en|bn (D-139). Collection tiles: new in, best sellers, sale.
export const getNavigation: MockHandler = (request, { now }) => {
  const locale = pickLocale(request.query?.locale);
  if (!locale)
    return fail(422, "VALIDATION_FAILED", "locale must be en or bn.");
  const link = toLink(locale);
  const data: Navigation = {
    audiences: AUDIENCES.map((audience) => ({
      id: audience.id,
      label: text(audience.label, locale),
      href: `/c/${audience.id}`,
      groups: audience.groups.map(link),
      columns: audience.columns.map((column) => ({
        title: text(column.title, locale),
        links: column.links.map(link),
      })),
      saleLinks: audience.saleLinks.map(link),
      collectionTiles: ["new", "best-sellers", "sale"].map((slug) =>
        categoryTile(`${audience.id}/${slug}`, locale, now),
      ),
    })),
    announcement: {
      messages: announcementMessages.map((message) => text(message, locale)),
    },
  };
  return ok(data);
};

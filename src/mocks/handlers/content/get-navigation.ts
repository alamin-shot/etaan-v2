import { announcementMessages } from "@/mocks/data/content/announcement";
import { juniorsNavigation } from "@/mocks/data/content/navigation-juniors";
import { menNavigation } from "@/mocks/data/content/navigation-men";
import { womenNavigation } from "@/mocks/data/content/navigation-women";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { categoryTile } from "@/mocks/helpers/category-tile";
import { ageGroupLinks, clothingLinks } from "@/mocks/helpers/menu-links";
import { ok } from "@/mocks/helpers/respond";
import type { Navigation } from "@/types/api/content";
import type { MockHandler } from "@/types/mocks/handler";
import type { MockNavLink } from "@/types/mocks/navigation";

const AUDIENCES = [menNavigation, womenNavigation, juniorsNavigation];

const CLOTHING = "Clothing";

const toLink = (link: MockNavLink) => ({ label: link.label, href: link.href });

// GET /content/navigation (D-139, D-238). Collection tiles: new in, best sellers, sale.
export const getNavigation: MockHandler = async (_request, { now, store }) => {
  const catalog = await loadCatalog(store);
  const link = toLink;
  const data: Navigation = {
    audiences: AUDIENCES.map((audience) => ({
      id: audience.id,
      label: audience.label,
      href: `/c/${audience.id}`,
      groups: ageGroupLinks(catalog.categories, audience.id),
      // "Clothing" comes from the categories (L3); "Featured" stays fixed.
      columns: audience.columns.map((column) => ({
        title: column.title,
        links:
          column.title === CLOTHING
            ? clothingLinks(catalog.categories, audience.id)
            : column.links.map(link),
      })),
      saleLinks: audience.saleLinks.map(link),
      collectionTiles: ["new", "best-sellers", "sale"].flatMap((slug) =>
        categoryTile(catalog, `${audience.id}/${slug}`, now),
      ),
    })),
    announcement: {
      messages: [...announcementMessages],
    },
  };
  return ok(data);
};

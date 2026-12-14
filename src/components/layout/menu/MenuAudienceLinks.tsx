import { MenuCollectionTiles } from "./MenuCollectionTiles";
import { NavLink } from "@/components/shared/nav-link";
import type { MenuAudienceLinksProps } from "@/types/components/layout/navigation";

// One audience's links inside the menu: age groups (Juniors), link columns, sale links, then the
// collection tiles (D-139).
export function MenuAudienceLinks({
  audience,
  locale,
}: MenuAudienceLinksProps) {
  return (
    <div className="flex flex-col gap-6 pb-2">
      {audience.groups.length > 0 ? (
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold caps">
          {audience.groups.map((link) => (
            <li key={link.href}>
              <NavLink href={`/${locale}${link.href}`}>{link.label}</NavLink>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {audience.columns.map((column) => (
          <section key={column.title} aria-label={column.title}>
            <h3 className="mb-3 text-xs caps text-fg-muted">{column.title}</h3>
            <ul className="flex flex-col gap-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <NavLink href={`/${locale}${link.href}`}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <ul className="flex flex-col gap-3">
        {audience.saleLinks.map((link) => (
          <li key={link.href}>
            <NavLink
              href={`/${locale}${link.href}`}
              className="font-bold text-sale"
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <MenuCollectionTiles tiles={audience.collectionTiles} locale={locale} />
    </div>
  );
}

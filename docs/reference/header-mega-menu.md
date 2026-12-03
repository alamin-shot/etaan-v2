# Announcement bar · Header · Mega menu

## Layout
- **Announcement bar:** one short message repeated in a horizontal marquee (scrolling). It sits above the header and is full width.
- **Header** (desktop):
  - left: audience tabs Men / Women / Juniors (uppercase);
  - centre: logo;
  - right: search icon, account icon, cart icon with count.
  - The header group is sticky: `position: sticky` on the header section, about 80 px tall on desktop.
- **Mobile header:** about 53 px. Hamburger "Menu" on the left, logo in the centre, search and cart on the right.

## Mega menu (per audience tab)
- The column order is the same for every audience:
  1. "New In" plus featured links;
  2. **Shop by categories**: a long list (outerwear, sweaters, sweatshirts, shirts, t-shirts, polos, denim, trousers, activewear, shorts, underwear, footwear, fragrances, accessories, "view all");
  3. a **sale group** (flat % off, per-category sale links, "last chance");
  4. **Shop by collection**: 3 image tiles (280 px wide), each with a title.
- **Juniors** first has age-group tabs: Toddler Girls 6M–6Y, Girls 6–14Y, Toddler Boys 6M–6Y, Boys 6–14Y. Each age group then repeats the same column pattern.
- Some links carry a sub-filter (`?constraint=faux-leather`), which is a deep link into a filtered category.

## Interactions
- The desktop mega menu opens on hover or focus of an audience tab, as a full-width panel.
- The mobile menu is a left drawer with audience tabs at the top, nested lists, and image tiles.
- The cart icon opens the right **cart drawer**. Search opens a **search modal**.

## Mapping to our plan
| Theirs | Ours (Part 2d / Part 1) |
|---|---|
| Announcement marquee | **missing**: `shared/announcement-bar` (CSS marquee, `prefers-reduced-motion` stops it). Gap G-05 |
| Audience tabs | our top-level categories (D-070 tree). Audience-first IA: gap G-01 |
| Mega menu panel | `useMegaMenu`, `ui` store `megaMenuOpenId` ✔ |
| Collection image tiles | **missing data**: the category tree has `image?` but no "featured collections" per menu. Gap G-02 |
| Mobile drawer | `Drawer` (left) + `useMobileNav` ✔ |
| Sticky header | layout shell ✔ (fixed height, no CLS) |

## Data flow
- The menu is static, CMS-driven navigation. Ours: server-rendered from `GET /catalog/categories` (cached), plus G-02 content.
- No client fetch is needed. The open/close state is client-only in the `ui` store.

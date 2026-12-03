# Home

## Layout (top to bottom, desktop)
1. Announcement marquee and sticky header (see `header-mega-menu.md`).
2. **Audience switcher.** Home has 3 full-width hero variants (Men / Women / Juniors), selected by `?category=men|women|juniors`. Each hero has separate desktop and mobile art (`<picture>`-like, two images).
3. **Shop by collection**: image tiles with titles.
4. **Category tiles**: a grid of category cards (t-shirts, polos, shirts, … per audience; per age group for juniors).
5. **"Categories in Focus"**: tab chips (for example Outerwear / Sweatshirts & Hoodies / Sweaters). Each tab shows a horizontal **product rail** of about 6 cards plus "View all".
6. More audience-specific rails (for example girls' footwear).
7. **Sale banner** per audience (desktop and mobile art) linking to a sale collection.
8. **Community** block: heading, sub-line, Instagram link (third-party UGC widget).
9. **Audience banners** linking to the other two audiences.
10. Newsletter ("Be the first to know" + email + subscribe), then the footer.

## Product card (rails and grids)
- Image at 2:3 ratio, lazy-loaded below the fold.
- Product name, fit label ("Regular Fit | Men"), price, colour names or swatches.
- **Quick add:** a "Select size" row (S/M/L/XL, or FREE) and "Add to basket", without leaving the page.
- A BNPL "pay in 3" line under the price (Pakistan provider).

## Interactions
- The audience switch reloads with `?category=`. The rails scroll horizontally (swipe or arrows). Tabs switch the rail content.
- Quick add opens the cart drawer, which contains the "added to your basket" notification.

## Mapping
| Theirs | Ours |
|---|---|
| Hero per audience | `/content/home` `hero[]` ✔; per-audience variants: G-01 |
| Category tiles | `featuredCategories[]` ✔ |
| Focus tabs + rail | `Tabs` + `Carousel rail` + `ProductCard rail` ✔; data in `sections[]` (shape needs a "tabbed rail" section type: G-03) |
| Quick add on card | **missing**: `ProductCardQuickAdd` + `useQuickAdd`. Gap G-04 |
| BNPL line | not in scope (no BD provider decided): G-08 |
| Community/Instagram | **missing**; third-party embed hurts CSP and performance: G-07 |
| Newsletter | **missing**: contract and rate limit: G-06 |

## Data flow
- Theirs: server-rendered Liquid plus client JS.
- Ours: home is static or cached (`get-home-cached`, locale). Rails are server components, and only the quick-add and tab controls are client leaves.
- **Note:** `?category=` on home would make our home dynamic if read on the server (§13.3). See G-01 for route options that keep home static.

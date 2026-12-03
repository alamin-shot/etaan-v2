# Category listing (`/collections/<handle>`)

## Layout
- **Desktop:**
  - breadcrumbs (HOME / MEN / MEN T-SHIRTS);
  - a row of **sub-category chips** (All, Basics, Textured, Graphics, … via `?constraint=`);
  - a **Filter** button that opens a drawer, with sort inside it;
  - a product grid.
- **Grid:**
  - flex wrap, gap of **40 px vertical and 6 px horizontal** (very tight columns, airy rows);
  - **2 columns on mobile (390 px)**, 4 columns on desktop (measured: card width ≈ grid / 4; the first measured row had 3 visible because of an inline banner);
  - image ratio **2:3**.
- **Load more:** a "loadmore-pagination" container shows "LOADING…", which means infinite or load-more paging. There are no numbered pages.

## Filters (drawer; `form.mobile-facets`, used for desktop too)
| Facet | Type | Count |
|---|---|---|
| Product type | checkbox | 2 |
| Colour | checkbox (named colours, with counts) | 63 |
| Size | checkbox (XS…XL with counts) | 8 |
| Season | checkbox (season codes) | 4 |
| Price | checkbox (*mis-configured: shows years*) | 100 |
| Gender | checkbox | 1 |
| Fit type | checkbox (Boxy / Oversized / Regular / Relaxed …) | 5 |
| Sort | radio: Featured, Most relevant, Best selling, Alphabetical, price/date (9 options) | 9 |

- Every option shows a **count** "(274 products)".
- The drawer has a sticky header and a sticky footer (apply / clear). Choosing an option does a full page refresh (their a11y note says so).
- robots.txt disallows `sort_by` and multi-`filter` URLs, which is a crawl-trap rule.

## Mapping
| Theirs | Ours |
|---|---|
| Breadcrumbs | `Breadcrumbs` + JSON-LD ✔ |
| Sub-category chips | sub-categories exist in the tree ✔; **missing UI**: `CategoryChips` (shared). G-09 |
| Filter drawer, sticky header/footer | `MobileFilterSheet` / `FilterPanel` (`Drawer`) ✔ |
| Facet counts | our `facets` contract has available values only: **add counts** (G-10) |
| Fit type, product type, season facets | **not in our contract** (size, colour, price, inStock only): G-10 |
| Load more / infinite | ours = numbered `Pagination` with crawlable links (D-043): G-11 |
| Sort options | ours: relevance/newest/price asc/desc. Theirs adds best selling and A–Z: G-10 |
| Full refresh on filter | ours: `router.replace` + Suspense hole (D-067), better ✔ |
| robots crawl-trap rules | D-043 canonical ✔; also add `Disallow` for filter/sort params in `robots.ts` (G-12) |

## Data flow
- Theirs: the server renders the filtered list; load-more fetches the next page through the section-rendering API.
- Ours: `list-products-cached` with filters as arguments inside the Suspense hole. Load-more (if chosen) would be a client leaf calling `/api/catalog/products?page=n` and appending results, with the URL `page` kept for back/forward.

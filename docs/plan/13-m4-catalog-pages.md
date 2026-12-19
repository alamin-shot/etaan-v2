# Milestone 4: catalog pages — PLAN (APPROVED 2026-12-06, D-217)
> **D-238 (2026-12-16): English-only store.** Routes live in `src/app/(shop)/` with no language prefix; Bangla is removed. This plan is updated to match; the original bilingual reasoning is kept in DECISIONS (D-031, D-066, D-071, marked superseded).

Scope (plan 05 §6.4, user 2026-12-06): home, category listing (filters, sort, Load more), product detail, search
results, collection tiles in the menu, JSON-LD, an audit row per page. Batch 0 (test stability) is done (D-216).
Builds on M3 services (all reads exist and are mock-backed). **No new packages.** Not in M4: cart, wishlist,
quick add (M6), auth (M5). Open questions in §8 decide size guide / content pages / back-in-stock.

## 1. Route map, rendering, budgets (§3, D-067, D-068, D-135)

| Route | Rendering | Data (M3 services) | LCP element · images · budget |
|---|---|---|---|
| `/` home | Static (prerendered; `'use cache'` hours, tags `home`, `nav`) | `getHomeCached`, `getActiveFlashSalesCached` | Hero image (`priority`, `sizes=100vw`, AVIF/WebP); rails lazy; client JS ≤ 90 KB gz |
| `/c/[...slug]` audience (`men`, `women`, `juniors`) | Static shell + content blocks (D-135) + product grid in a `<Suspense>` dynamic hole that reads `searchParams` (D-067) | `getCategoryCached`, `listProductsCached` | First banner or first card image; ≤ 100 KB |
| `/c/[...slug]` group/leaf/collection | Same: static header/breadcrumbs, grid + filters in the dynamic hole; `generateStaticParams` for every category | `getCategoryCached`, `listProductsCached` (facets in meta) | First card image (`priority` on first row only); ≤ 100 KB |
| `/p/[slug]` | Static (`generateStaticParams` for all products); price/stock in a separately cached section (`minutes`, D-068); variant from URL read in a client leaf under `<Suspense>` (§13.3) | `getProductCached`, `getProductAvailabilityCached`, `getRelatedProductsCached`, `getSizeGuideCached` | Main gallery image (`priority`); thumbnails lazy; ≤ 110 KB |
| `/search` | Dynamic, `noindex` (D-042); results in the dynamic hole | `searchProducts` (server, uncached) | First card image; ≤ 100 KB |

All pages: `generateMetadata` (title, description, OG, canonical = clean URL without params, D-043; no hreflang, D-238),
`loading.tsx` (Loader fullscreen) where a segment needs it, `error.tsx` thin wrapper, `notFound()` for unknown slugs.
Fonts: existing `next/font` setup (M2). JSON-LD (D-040, D-106): BreadcrumbList (category, product), ItemList (listing),
Product + Offer (product; price/availability from the cached section), WebSite + SearchAction (home).

## 2. Component map (`src/components/pages/…`, reuse first)

- `pages/home/sections/`: `HeroBanner/` (Carousel + pause button, A-3), `TileGrid/`, `TabbedRail/` (Tabs + rail),
  `ProductRail/`, `PromoBanner/`; `HomeSections.tsx` maps the D-139 union to sections.
- `pages/category/`: `sections/CategoryHeader/` (title, breadcrumbs, count), `sections/ContentBlocks/` (audience landing),
  `lists/ProductGrid/` (server, cards), `toolbar/ListingToolbar/` (SortSelect C, FilterButton C, DensityToggle C `?view=`,
  D-169 A-5), `filters/FilterPanel/` (C; desktop panel / mobile Drawer, one component, D-206), `lists/LoadMore/` (C) +
  crawlable `<a href="?page=n">` links (D-136), `EmptyResults`.
- `pages/product/`: `sections/ProductGallery/` (C, Carousel; thumbnails), `sections/ProductSummary/` (name, PriceTag,
  badges), `forms/VariantPicker/` (C; Swatch colour + size buttons, sold-out disabled, D-033), `sections/InfoRows/`
  ("+" rows → right Drawers, D-140; size guide drawer), `sections/RelatedRail/`.
- `pages/search/`: header (query, count) + reuses the category toolbar, filters, grid, Load more (D-174).
- **Promoted to `shared/`** (used by 2+ pages): `product-card/ProductCard` (server; image, name, PriceTag, badges,
  fit label, D-137), `product-rail/ProductRail`, `breadcrumbs/Breadcrumbs`, `json-ld/JsonLd`, `listing/*` (toolbar,
  filters, grid, Load more — shared by category and search).
- `layout/menu/`: `MenuCollectionTiles` (3 tiles from navigation, D-139) inside the existing MenuPanel.

## 3. "use client" leaves (each one line)

SortSelect (changes `?sort` via replace) · FilterPanel (toggles facet params, debounced price, page → 1) ·
DensityToggle (`?view=`) · LoadMore (fetches next page via `/api`, appends, `?page` via replace) · ProductGallery
(swipe/thumbnail state) · VariantPicker (reads/writes `?colour`/`?size`) · InfoRow drawer openers · HeroBanner
controls (pause/play, A-3). Pages, layouts and cards stay server components.

## 4. State, hooks, URL params

- **Store `listing`** (per-request factory + provider around the grid only, §10.7, because it starts from server data):
  appended pages for Load more; reset when filters/sort change. No user data, not persisted.
- `ui` store: `drawer` key for PDP info rows / size guide (existing store, new key).
- Super hooks (`src/hooks/listing/`, `src/hooks/product/`): `useProductListing` (sort, page, Load more),
  `useFilters` (toggle, setPrice, clearAll), `useProductDetail` (selected colour/size, matching SKU from the cached
  availability; add to cart arrives in M6). One sub-hook per file.
- URL params (`src/lib/params/listing/`, `src/lib/params/product/`, types in `src/types/params/`): `sort`, `page`,
  `size`, `colour`, `fit`, `productType`, `season` (comma lists in the page URL; sent to the API as repeated keys,
  D-214), `price=min-max` (taka in the URL → poisha for the API), `inStock=1`, `view`, `q`; product `colour`, `size`.
  Unknown values are dropped, never errors. Canonical strips all params; robots disallows filter/sort, never `page`.

## 5. Batches (each: code → tests → checklist → docs → audit row)

| # | Batch |
|---|---|
| 1 | Params parsers + types + unit tests (test-first); `JsonLd`, `Breadcrumbs`, metadata helpers for catalog pages |
| 2 | Shared `ProductCard`, `ProductRail`, grid skeleton wiring; menu collection tiles |
| 3 | Home page: section mapper + 5 section types, hero carousel with pause, JSON-LD; e2e + axe |
| 4 | Category page shell: header, breadcrumbs, audience content blocks, `generateStaticParams`, not-found |
| 5 | Listing hole: grid from `searchParams`, sort, filters (desktop + mobile drawer), density, empty state |
| 6 | Load more: `listing` store + provider, hook, `/api` fetch, `?page` replace, crawlable links, restore on refresh (§8 Q6) |
| 7 | Product page: gallery, summary, variant picker with URL params, cached price/stock section, JSON-LD |
| 8 | Product info drawers + size guide drawer, related rail |
| 9 | Search results page (`noindex`), reusing the listing parts |
| 10 | Items from §8 answers (size guide page, content pages, back-in-stock) if included |
| — | **Stop:** full checks (unit 3×, e2e 3×), Lighthouse per page (SEO 100 on indexable, ≥ 90 others), AUDITS rows, report |

## 6. Files (outline; exact list per batch in each batch report)

`src/app/(shop)/{c/[...slug],p/[slug],search}/{page,loading,error}.tsx`; `src/components/pages/{home,category,product,search}/…`;
`src/components/shared/{product-card,product-rail,breadcrumbs,json-ld,listing}/…`; `src/hooks/{listing,product}/…`;
`src/store/listing/{listing-store,listing-selectors,create-listing-store}.ts` + `src/store/provider/ListingStoreProvider.tsx`;
`src/hooks/store/use-listing-store.ts`; `src/lib/params/{listing,product}/…`; `src/lib/seo/json-ld/…`;
`src/types/{params,store,components}/…`; messages `catalog.json`, `product.json` (English); tests unit + e2e per batch.

## 7. Tests

Unit: params parsers, price conversion, JSON-LD builders, hooks with mocked services. E2E (prod project): every page
renders on first paint with shared filter links (no layout shift), Load more + back/forward/refresh restore, variant
URL restore, 404 for unknown slugs, axe in both languages and themes, JSON-LD fields parsed and checked.

## 8. Questions (ONE batch)

1. Second-language newsletter messages (moot since D-238): your reply had the template "[approved / change: …]" unfilled. Approve as shown?
2. Default sort on category pages: `newest` (02c proposal) or `relevance`? Search stays `relevance`.
3. Product page purchase area before cart exists (M6): (a) build size/colour picker + Add to bag button now, button wired in M6 (shown disabled until then), or (b) picker now, button added in M6?
4. Back-in-stock "Notify me" (D-170, BotID Basic): build in M4 (mock endpoint + guest email form) or with the cart in M6?
5. Size guide page (`/size-guide`, D-140) and content pages (about, shipping, returns-policy, privacy, terms, contact, faq): plan 05 puts them in M4, your list didn't. Include in M4 (batch 10) or a later milestone?
6. Refresh/shared link with `?page=3`: render pages 1–3 (exact view restore, §13.5; parallel fetches, capped at page 5 = 120 cards) or only page 3 with a "Load previous" link?
7. Header search in M4: (a) results page only, header search icon links to it, or (b) also the suggestions UI (mobile modal / desktop inline, D-140) using `/search/suggest`?
8. Product gallery: show only the selected colour's images (switch on swatch), or all colours' images in one gallery?

## Launch status (D-263)
DONE: all catalogue pages. LAUNCH: add-to-bag + quick add wired to the cart (L5); wishlist hearts and gift-card links hidden by switch (L12). POSTPONED: wishlist, back-in-stock form.

# PLAN — ENGLISH-ONLY STORE (refactor before M5 batch 5)

> **D-269 (2026-12-19): the admin moved to `<domain>/admin`.** Wherever this plan says `admin.<domain>`, `admin.localhost` or "admin host", read `/admin` on the shop's domain; staff cookies are `__Secure-adm_*` with Path=/admin and SameSite=Strict; the staff API is `/admin/api/*`. Details: `docs/plan/19-admin-path-move.md`.

Status: **APPROVED (D-238) and built 2026-12-16.** Requested by the user (2026-12-16). Supersedes D-031, D-066, D-071
and every Bangla decision (list in §7). Batch 5 (header account link, login page …) follows this refactor.

## 1. Goal

One language (English). Storefront URLs without a language prefix: `/`, `/c/...`, `/p/...`, `/search`, `/size-guide`,
content pages (`/about` …), `/login` etc. (batch 5), `/demo/mailbox`, `/dev/ui`. The text layer stays (dictionaries in
`src/messages/en/`, read through `getDictionary`), so a language can be added again later. Kept: ৳ and BDT, Bangladesh
phone and address rules, Asia/Dhaka time, the dark-mode toggle.

## 2. Routing

- **Route group `(shop)`** holds the storefront root layout and pages: `src/app/[locale]/…` moves to `src/app/(shop)/…`.
  The admin keeps its own root layout (`src/app/admin/layout.tsx`, D-147); two root layouts in route groups is the
  documented Next.js pattern. (Decision Q1.)
- `(shop)/layout.tsx`: `<html lang="en">`, no `generateStaticParams` for locales, no `next/root-params`.
- `(shop)/[page]/page.tsx` (content pages) and `(shop)/[...rest]/page.tsx` (404 page) move to the root of the group.
  Static routes (`/c`, `/p`, `/search`, `/size-guide`, `/page-not-found`, `/dev`, later `/login`, `/demo`) win over
  `[page]` by Next.js route priority; `classifyPath` and `route-patterns.ts` lose the locale segment.
- **`proxy.ts`** order (redirects before the 404 logic, as asked):
  1. admin host rewrite (unchanged); `/admin` on the shop host → 404 (unchanged);
  2. **old URLs:** `/en`, `/bn` → `/`; `/en/*`, `/bn/*` → `/*` with **308**, path and query kept (new
     `src/lib/proxy/legacy-locale-redirect.ts`);
  3. internal 404 rewrite, dev pages in production, closed demo pages, unknown patterns, missing items → 404 (unchanged
     logic, without the locale segment).
  - Removed: the `/` → Accept-Language redirect and its `Vary: Accept-Language` header.
- `/` is served directly (static home). Internal links, typed routes, breadcrumbs, JSON-LD, canonical URLs, sitemap,
  llms.txt and robots use prefix-free paths. `robots`: `/*/demo/` → `/demo/`, `/*/dev/` style lines → `/dev/`.
- Redirect cost: old URLs cost one proxy hop; Google follows 308 as permanent. Old `/en/...` links in the wild keep
  working forever (the rule stays in `proxy.ts`).

## 3. Text, numbers, dates

- `getDictionary(namespace)` (no locale argument). `src/messages/en/*.json` stays where it is (folder name kept so a
  second language is a drop-in). `src/messages/bn/` deleted. Message types unchanged (`Messages`, `Namespace`).
- Every component and hook that passed `locale` drops it: hrefs (`/${locale}/c/...` → `/c/...`), formatters, cached
  services (`"use cache"` functions lose the `locale` argument, so cache keys change once on deploy; cache tags stay
  the same, the revalidate contract is unchanged).
- Prices: `formatMoney(poisha)` → "৳1,250" only (one `Intl.NumberFormat`, en-BD as now). Dates, countdown, pagination,
  slide labels: Western digits only (`local-digits.ts` deleted). Date formatting keeps Asia/Dhaka.
- Fonts: `--font-sans` drops "Noto Sans Bengali", "Nirmala UI", "Kohinoor Bangla" (Inter + system-ui + sans-serif).
- Error pages (`global-error.tsx`, `use-error-messages`): English text from the dictionary, `lang="en"`.

## 4. Data layer and contracts

- API reads lose `?locale=`: categories, products, product, related, size guides, search, suggest, home, content pages,
  flash sales, delivery zones, gift-card products (API-CONTRACTS rows). Newsletter body `{ email, locale }` →
  `{ email }`. The note "Localised text comes as `{ en, bn }`" is removed: text fields are plain strings.
  (Decision Q3: these are backend contract changes; the auth summary sent to the backend developer is not affected.)
- Mock data: every `{ en, bn }` text becomes a plain English string (the bn copy is deleted); `LocalizedText`,
  `pickLocale`, `text()` removed; handlers stop reading `locale`.
- `Accept-Language`: no longer sent by the browser interceptor or forwarded to the backend (Decision Q2).
- Contract summary for the backend developer: drop the line "We send … `Accept-Language`" if Q2 = remove.

## 5. Removed

Locale switcher (footer, menu), `hreflang` alternates (metadata and sitemap), bn sitemap entries, `/bn` robots lines,
Bangla font stack, the `/bn` Lighthouse gate (every mobile page gates at 90), bn unit/e2e tests, Bangla digits,
`next/root-params` use, and three packages that only served language negotiation: `negotiator`, `@types/negotiator`,
`@formatjs/intl-localematcher` (Decision Q4: uninstall).

## 6. Tests and checks

- New: `tests/unit/proxy/legacy-locale-redirect.test.ts` (path and query kept, `/en` and `/bn` alone → `/`, `/eng` or
  `/bnx` not touched, 308 status) and `tests/e2e/redirects.spec.ts` (real server: `/en/c/men?sort=newest` →
  308 → `/c/men?sort=newest`; `/bn/p/oxford-shirt` → `/p/oxford-shirt`; `/en/nope` → 308 → real 404 status;
  `/` → 200 without any redirect). `i18n-404.spec.ts` becomes `not-found.spec.ts` (404 status checks without
  prefixes).
- Updated: every spec and unit test that visits `/en/...` or checks bn output.
- After the refactor: typecheck, lint, unit, full e2e (prod + dev), production build (route table stays ○/◐), and
  Lighthouse on every page, mobile and desktop: Performance ≥ 90, Accessibility and Best Practices ≥ 90, SEO 100 on
  indexable pages (`lighthouse/shared.cjs` URL list without prefixes; one mobile gate of 90).

## 7. Decisions to log

New **D-238 English-only store** (date of approval). Marked superseded (text kept, a "Superseded by D-238" note added):
D-031, D-066, D-071 fully; **partly** (only their Bangla/locale parts): D-040 (hreflang), D-070 (`/[locale]` in URL
shapes), D-125 (intl-localematcher/negotiator), D-135, D-180, D-181, D-229 (`[locale]` route paths), D-193 (en/bn
preview), D-197 and D-201 (bn price format), D-208 (bn key-parity test), D-217 (bn newsletter copy), D-223 (bn font
and gate), D-225 (path becomes `(shop)`), D-230, D-232 and D-237 (bn copy columns), D-236 (login URL shape).

## 8. Docs and rules updated in the same batch

CLAUDE.md (§1 folder note for `(shop)`, §3.7 list unchanged, §6.2 exception path `src/app/(shop)/`), PROJECT,
ARCHITECTURE, STATE, HOOKS, API-CONTRACTS, FILE-MAP, PROGRESS, DECISIONS, AUDITS (new Lighthouse table), every plan
file that shows `/[locale]`, `/en`, `/bn` or bn copy (01, 02*, 03, 04, 05, 06, 07 — SEO editor English only — 09–14),
`src/components/README.md`, and the dev preview page (no bn sections).

## 9. Files

### 9.1 Moved (12)
- `src/app/[locale]/[...rest]/page.tsx` → `src/app/(shop)/[...rest]/page.tsx`
- `src/app/[locale]/[page]/page.tsx` → `src/app/(shop)/[page]/page.tsx`
- `src/app/[locale]/c/[...slug]/page.tsx` → `src/app/(shop)/c/[...slug]/page.tsx`
- `src/app/[locale]/dev/ui/page.tsx` → `src/app/(shop)/dev/ui/page.tsx`
- `src/app/[locale]/error.tsx` → `src/app/(shop)/error.tsx`
- `src/app/[locale]/layout.tsx` → `src/app/(shop)/layout.tsx`
- `src/app/[locale]/not-found.tsx` → `src/app/(shop)/not-found.tsx`
- `src/app/[locale]/p/[slug]/page.tsx` → `src/app/(shop)/p/[slug]/page.tsx`
- `src/app/[locale]/page-not-found/page.tsx` → `src/app/(shop)/page-not-found/page.tsx`
- `src/app/[locale]/page.tsx` → `src/app/(shop)/page.tsx`
- `src/app/[locale]/search/page.tsx` → `src/app/(shop)/search/page.tsx`
- `src/app/[locale]/size-guide/page.tsx` → `src/app/(shop)/size-guide/page.tsx`

### 9.2 Deleted (30)
- **src/components/shared/** (4): `locale-switcher/LocaleLinks.tsx`, `locale-switcher/LocaleLinksWithQuery.tsx`, `locale-switcher/LocaleSwitcher.tsx`, `locale-switcher/index.ts`
- **src/constants/** (2): `locale-names.ts`, `locales.ts`
- **src/constants/dev-ui/** (1): `preview-copy-bn.ts`
- **src/hooks/i18n/** (1): `use-locale-options.ts`
- **src/lib/i18n/** (4): `get-locale.ts`, `is-locale.ts`, `negotiate-locale.ts`, `switch-locale-path.ts`
- **src/lib/text/** (1): `local-digits.ts`
- **src/mocks/helpers/** (1): `localize.ts`
- **src/types/components/** (1): `shared/locale-switcher.ts`
- **src/types/i18n/** (1): `locale.ts`
- **src/validations/api/** (1): `locale-schema.ts`
- **tests/unit/** (1): `i18n/negotiate-locale.test.ts`
- **tests/e2e/** (1): `i18n-404.spec.ts`
- **src/messages/bn/** (11): `auth.json`, `catalog.json`, `common.json`, `content.json`, `errors.json`, `footer.json`, `header.json`, `menu.json`, `product.json`, `search.json`, `seo.json`

### 9.3 New (4)
- `src/lib/proxy/legacy-locale-redirect.ts` — `/en|/bn` → prefix-free 308.
- `src/app/(shop)/` — the moved files above (group folder).
- `tests/unit/proxy/legacy-locale-redirect.test.ts`, `tests/e2e/redirects.spec.ts` (+ `not-found.spec.ts` replacing
  `i18n-404.spec.ts`).

### 9.4 Edited (281 found by search; each is checked and changed where it uses the locale, bn text or prefixed URLs)
- **CLAUDE.md/** (1): `CLAUDE.md`
- **docs/** (8): `API-CONTRACTS.md`, `ARCHITECTURE.md`, `AUDITS.md`, `DECISIONS.md`, `FILE-MAP.md`, `HOOKS.md`, `PROGRESS.md`, `STATE.md`
- **docs/plan/** (15): `01-foundation.md`, `02a-api-contracts.md`, `02b-mock-http-services.md`, `02c-stores-hooks-params.md`, `02d-ui-catalogue.md`, `03-auth-security.md`, `05-seo-quality-build-order.md`, `07-admin-dashboard.md`, `08-m0-file-list.md`, `09-m1-design-tokens.md`, `10-m1-ui-build-order.md`, `11-m2-layout-shell.md`, `12-m3-data-layer.md`, `13-m4-catalog-pages.md`, `14-m5-auth.md`
- **docs/reference/** (3): `content-footer-404.md`, `gaps.md`, `home.md`
- **lighthouse/** (2): `lighthouserc.mobile.cjs`, `shared.cjs`
- **src/app/** (1): `global-error.tsx`
- **src/components/** (1): `README.md`
- **src/components/features/** (8): `search/SearchDialog.tsx`, `search/SearchField.tsx`, `search/SearchPageForm.tsx`, `search/SearchSuggestions.tsx`, `search/SuggestedCategories.tsx`, `search/SuggestedProducts.tsx`, `search/launcher/SearchLauncher.tsx`, `session/SessionLayer.tsx`
- **src/components/layout/** (14): `announcement-bar/AnnouncementBar.tsx`, `footer/FooterLegal.tsx`, `footer/SiteFooter.tsx`, `footer/newsletter/NewsletterFormLive.tsx`, `header/AudienceNav.tsx`, `header/HeaderActions.tsx`, `header/Logo.tsx`, `header/SearchLink.tsx`, `header/SiteHeader.tsx`, `menu/MenuAudienceLinks.tsx`, `menu/MenuCollectionTiles.tsx`, `menu/MenuExtras.tsx`, `menu/SiteMenu.tsx`, `skip-link/SkipLink.tsx`
- **src/components/pages/** (35): `category/CategoryPageView.tsx`, `category/CategoryView.tsx`, `category/LandingView.tsx`, `category/sections/CategoryHeader.tsx`, `category/sections/SubCategoryTabs.tsx`, `content/ContentView.tsx`, `dev-ui/PreviewShell.tsx`, `dev-ui/demos/CarouselDemo.tsx`, `dev-ui/demos/DateDemos.tsx`, `dev-ui/demos/RatingDemo.tsx`, `dev-ui/demos/SliderDemo.tsx`, `dev-ui/demos/TabLinksDemo.tsx`, `dev-ui/demos/TabsDemo.tsx`, `dev-ui/preview-labels.ts`, `dev-ui/preview-sections-more.tsx`, `dev-ui/preview-sections.tsx`, `dev-ui/sections/PaginationPreview.tsx`, `dev-ui/sections/PriceTagPreview.tsx`, `dev-ui/sections/ThemeTogglePreview.tsx`, `home/HomeContentView.tsx`, `home/sections/flash-sale/CountdownUnit.tsx`, `home/sections/flash-sale/FlashSaleCountdown.tsx`, `home/sections/flash-sale/FlashSaleStrip.tsx`, `product/ProductView.tsx`, `product/gallery/ProductGalleryView.tsx`, `product/info/DeliveryInfo.tsx`, `product/purchase/PurchasePanelView.tsx`, `product/purchase/SizePicker.tsx`, `product/sections/InfoRows.tsx`, `product/sections/ProductDescription.tsx`, `product/sections/PurchaseSection.tsx`, `product/sections/RelatedProducts.tsx`, `search/SearchView.tsx`, `search/sections/SearchResults.tsx`, `size-guide/SizeGuideView.tsx`
- **src/components/shared/** (20): `content-sections/ContentSections.tsx`, `content-sections/ProductRailSection.tsx`, `content-sections/TabbedRail.tsx`, `content-sections/TileGrid.tsx`, `content-sections/hero-banner/HeroBanner.tsx`, `listing/ListingGrid.tsx`, `listing/ListingResults.tsx`, `listing/ListingResultsView.tsx`, `listing/LoadMore.tsx`, `listing/PageLinks.tsx`, `listing/filter-drawer/FilterDrawer.tsx`, `listing/filter-drawer/FilterFacets.tsx`, `listing/filter-drawer/PriceFacet.tsx`, `not-found-view/NotFoundView.tsx`, `product-card/ProductCard.tsx`, `product-rail/ProductRail.tsx`, `product-rail/RailCarousel.tsx`, `simple-page/SimplePage.tsx`, `size-guide/MeasurementTable.tsx`, `size-guide/SizeGuidePanel.tsx`
- **src/components/ui/** (6): `calendar/Calendar.tsx`, `calendar/CalendarGrid.tsx`, `date-picker/DatePicker.tsx`, `pagination/PageNumbers.tsx`, `pagination/Pagination.tsx`, `price-tag/PriceTag.tsx`
- **src/config/routes/** (1): `route-patterns.ts`
- **src/constants/content/** (1): `content-pages.ts`
- **src/constants/dev-ui/** (2): `preview-copy.ts`, `preview-more.ts`
- **src/hooks/i18n/** (1): `use-error-messages.ts`
- **src/hooks/newsletter/** (1): `use-newsletter-form.ts`
- **src/hooks/search/** (3): `use-search-dialog.ts`, `use-search-form.ts`, `use-suggestions.ts`
- **src/lib/api-handlers/** (1): `catalog-exists.ts`
- **src/lib/api-proxy/** (1): `forward-headers.ts`
- **src/lib/auth/** (1): `login-url.ts`
- **src/lib/catalog/** (3): `category-breadcrumbs.ts`, `product-breadcrumbs.ts`, `rail-query.ts`
- **src/lib/date/** (5): `format-date-time.ts`, `format-date.ts`, `format-long-date.ts`, `get-current-year-cached.ts`, `week-start.ts`
- **src/lib/http/** (1): `request-interceptor.ts`
- **src/lib/i18n/** (2): `get-dictionary.ts`, `message-loaders.ts`
- **src/lib/money/** (1): `format-money.ts`
- **src/lib/params/** (2): `listing/to-product-query.ts`, `search/search-url.ts`
- **src/lib/proxy/** (2): `is-missing-item.ts`, `not-found-response.ts`
- **src/lib/routing/** (2): `classify-path.ts`, `match-route-pattern.ts`
- **src/lib/seo/** (5): `build-llms-txt.ts`, `build-metadata.ts`, `json-ld/product.ts`, `json-ld/website.ts`, `sitemap/sitemap-entries.ts`
- **src/lib/text/** (3): `format-number.ts`, `format-two-digits.ts`, `slide-label.ts`
- **src/mocks/data/** (15): `catalog/colours.ts`, `catalog/flash-sale.ts`, `catalog/options.ts`, `catalog/product-copy.ts`, `catalog/size-guides/index.ts`, `catalog/size-guides/measurements.ts`, `content/announcement.ts`, `content/delivery-zones.ts`, `content/home-copy.ts`, `content/home.ts`, `content/landing.ts`, `content/navigation-juniors.ts`, `content/navigation-men.ts`, `content/navigation-women.ts`, `content/pages.ts`
- **src/mocks/handlers/** (11): `catalog/get-category-tree.ts`, `catalog/get-category.ts`, `catalog/get-product.ts`, `catalog/get-related.ts`, `catalog/list-products.ts`, `catalog/size-guides.ts`, `content/content-reads.ts`, `content/get-navigation.ts`, `promotions/promotion-reads.ts`, `search/search.ts`, `search/suggest.ts`
- **src/mocks/helpers/** (13): `banner-image.ts`, `build-facets.ts`, `category-tile.ts`, `category.ts`, `find-category.ts`, `option-label.ts`, `parse-seed.ts`, `product-image.ts`, `sample-page.ts`, `search-products.ts`, `sort-products.ts`, `to-product-card.ts`, `to-product-detail.ts`
- **src/** (1): `proxy.ts`
- **src/services/catalog/** (7): `get-all-size-guides.ts`, `get-category-cached.ts`, `get-category-tree-cached.ts`, `get-product-cached.ts`, `get-related-products-cached.ts`, `get-size-guide-cached.ts`, `list-size-guides-cached.ts`
- **src/services/content/** (5): `get-active-flash-sales-cached.ts`, `get-content-page-cached.ts`, `get-delivery-zones-cached.ts`, `get-home-cached.ts`, `get-navigation-cached.ts`
- **src/services/seo/** (2): `get-sitemap.ts`, `list-llms-links.ts`
- **src/styles/** (2): `tokens.css`, `utilities.css`
- **src/types/api/** (1): `content.ts`
- **src/types/components/** (18): `features/search.ts`, `layout/navigation.ts`, `pages/category.ts`, `pages/content.ts`, `pages/dev-ui.ts`, `pages/home.ts`, `pages/product.ts`, `pages/search.ts`, `shared/content-sections.ts`, `shared/listing-filters.ts`, `shared/listing-results.ts`, `shared/listing.ts`, `shared/product-card.ts`, `shared/simple-page.ts`, `shared/size-guide.ts`, `ui/calendar.ts`, `ui/pagination.ts`, `ui/price-tag.ts`
- **src/types/forms/** (2): `newsletter.ts`, `search.ts`
- **src/types/mocks/** (3): `catalog.ts`, `handler.ts`, `navigation.ts`
- **src/types/routes/** (1): `category.ts`
- **src/types/seo/** (1): `metadata.ts`
- **src/validations/api/** (4): `catalog/product-query-schema.ts`, `common-schemas.ts`, `newsletter-request-schema.ts`, `search/search-schemas.ts`
- **tests/e2e/** (14): `api-proxy.spec.ts`, `catalog-a11y.spec.ts`, `content-pages.spec.ts`, `created-items.spec.ts`, `dev-ui-a11y.spec.ts`, `layout-shift.spec.ts`, `mobile-width.spec.ts`, `newsletter.spec.ts`, `product-page.spec.ts`, `seo-files.spec.ts`, `shell-a11y.spec.ts`, `shell-header.spec.ts`, `shell-menu.spec.ts`, `tabs-accordion.spec.ts`
- **tests/helpers/** (1): `contract.ts`
- **tests/unit/** (28): `catalog/product-card.test.tsx`, `config/demo-gate.test.ts`, `data/api-proxy-helpers.test.ts`, `data/cached-services.test.ts`, `data/contract-schemas.test.ts`, `data/mock-navigation.test.ts`, `date/dates.test.ts`, `date/flash-sale-time.test.ts`, `http/session-watcher.test.ts`, `i18n/messages.test.ts`, `lib/fill.test.ts`, `lib/format-money.test.ts`, `lib/format-number.test.ts`, `lib/route-patterns.test.ts`, `mocks/catalog-contract.test.ts`, `mocks/catalog-errors.test.ts`, `mocks/content-contract.test.ts`, `mocks/list-helpers.test.ts`, `mocks/search-contract.test.ts`, `params/listing-params.test.ts`, `params/search-params.test.ts`, `security/newsletter-handler.test.ts`, `seo/build-metadata.test.ts`, `seo/json-ld.test.ts`, `seo/sitemap.test.ts`, `ui/calendar.test.tsx`, `ui/pagination-rating.test.tsx`, `ui/price-tag.test.tsx`
- Also: `package.json`, `package-lock.json` (Q4).

## 10. Risks (plain words)

- **Big diff (~320 files).** Mostly mechanical, but easy to miss a spot. Guard: typecheck (typed routes catch every old
  `/${locale}` link), the search above re-run at the end must return only intended hits, full e2e + Lighthouse.
- **SEO:** Google has `/en/...` URLs indexed. 308 passes their ranking to the new URLs; the sitemap lists only new URLs.
  `/bn/...` pages disappear from search over time (they redirect to English). Search Console: submit the new sitemap.
- **Cache:** cached data is keyed without locale after deploy; the first visits refill the caches (no stale bn text).
- **Mock store:** unchanged (no locale in keys).
- **Two root layouts:** moving between the shop and `/admin` is already a full page load; no change in behaviour.
- **`[page]` at the root:** a new top-level static route must never share a name with a content page slug; the content
  slugs list (`content-pages.ts`) is checked in a unit test against the reserved names (`c`, `p`, `search`,
  `size-guide`, `login`, `register`, `account`, `demo`, `dev`, `cart`, `checkout`, `api`, `admin`, …).
- **Lighthouse:** removing the Bangla stack changes nothing for English pages; the gate may tighten to 90 for every
  mobile page (it already was 90 for /en).

## 11. Questions for you

1. **Route group `(shop)`** for the storefront root layout (admin keeps its own root layout)? (Recommended: yes.)
2. **Accept-Language:** stop sending it to the backend? (Recommended: yes, remove; there is only one language.)
3. **Backend contract:** drop `?locale=` from all reads and `locale` from the newsletter body, text fields plain
   strings? (Recommended: yes; I'll mark these rows "changed, pending backend agreement" like the auth summary.)
4. **Packages:** uninstall `negotiator`, `@types/negotiator`, `@formatjs/intl-localematcher`? (Recommended: yes.)
5. **Reserved slugs test** for content pages vs top-level routes (§10)? (Recommended: yes.)
6. **Folder name** `src/messages/en/` kept as is (drop-in for a future language)? (Recommended: yes.)

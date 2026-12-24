# FILE-MAP

Milestone 0 (2026-12-03); M1 batches 0–4 (2026-12-05). Folders exist only once they hold a real file (D-179); the planned tree is in `docs/plan/01-foundation.md` §1.

## Root
- `package.json` — exact pinned versions (D-133), scripts (dev, build, start, lint, typecheck, format, test, test:e2e), `overrides` playwright-core 1.65.1 (D-195), `engines` (D-065).
- `package-lock.json` — committed lockfile (§14.7).
- `.nvmrc` — `26`.
- `.gitignore` — build output, env files (except `.env.example`), `.mock-store/`, test output, reference shots, `AGENTS.md`.
- `.gitattributes` — `* text=auto eol=lf` (M0-5).
- `.env.example` — every variable, empty, one comment each.
- `tsconfig.json` — strict, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, `@/*` alias.
- `next.config.ts` — validates env, Cache Components + Partial Prefetching, typedRoutes, Tailwind Turbopack loader, headers (storefront everywhere; admin headers on /admin and /admin/*, D-269).
- `eslint.config.mjs` — next core-web-vitals + TS + full jsx-a11y recommended; no-console, consistent type imports, import order, `no-restricted-imports` (`@/app/*` and `../*` banned).
- `prettier.config.mjs`, `.prettierignore` — Prettier defaults + Tailwind class sorting; docs excluded.

## src/
- `proxy.ts` — `/admin` and `/admin/*` → `adminProxy` (D-269); old `/en/*` and `/bn/*` → 308 to the same page without the prefix, query kept (`lib/proxy/legacy-locale-redirect.ts`, D-238); unknown paths → real 404.

## src/config/
- `env-schema.ts` — Zod schema for server env + production rules; no `server-only` so `next.config.ts` can use it.
- `env.ts` — `server-only` parsed server env for app code.
- `env-public.ts` — validated `NEXT_PUBLIC_` values.
- `next/security-headers.ts` — storefront headers (CSP in M5).
- `next/admin-headers.ts` — admin-only headers: noindex, frame-ancestors none, no-store.
- `next/images.ts` — AVIF/WebP, empty `remotePatterns`.
- `site/site.ts` — placeholder brand name (D-030).

## src/constants/
- `theme/themes.ts`, `theme/theme-script.ts` — theme names, default, storage key; the fixed no-flash script (D-186).
- `ui/variants.ts` — every `as const` variant list; `ui/icon-shapes.ts` — the 24 icon paths (D-196, D-203).
- `errors/error-copy.ts` — English error/404/loading text until the M2 dictionaries.
- `dev-ui/` — preview route segment, preview copy (`preview-copy-en`, `preview-more-en`), token list.

## src/lib/
- `cn.ts` — clsx + tailwind-merge. `money/` — `formatMoney`, `warnIfPaisa` (D-197, D-202). `pricing/round-down-to-taka.ts` — server rounding, always down, refunds too (D-204).
- `a11y/` — `fieldIds`, `describedBy`, `moveFocus`. `dom/` — scroll lock, wait for animations, popover support, floating placement.
- `ui/` — `isIconName`, `pageRange`, `pageRangeCompact`. `date/` — ISO date maths (UTC), `todayInDhaka`, week start, month grid, `formatIsoDate`.
- `dom/close-floating.ts`, `dom/place-tab-indicator.ts` (D-206), `dom/sheet-drag.ts` (swipe-to-close, D-207). `text/` — `fill` ({n} templates), `formatNumber` (en-BD grouping). `theme/apply-theme.ts` — set `data-theme` + save; read it back.

## src/app/
- `global-error.tsx` — client error boundary with its own html/body; imports globals.css.
- `(shop)/layout.tsx` — storefront root layout (route group, `lang="en"`, metadata, globals.css; D-238).
- `(shop)/page.tsx` — home (M4).
- `(shop)/not-found.tsx` (no `loading.tsx`, D-222/D-225), `(shop)/error.tsx`, `global-error.tsx` — shared ErrorView (M1).
- `admin/layout.tsx` — admin root layout (English, noindex, `data-app="admin"`, own theme script, Inter, `styles/admin.css`).
- `admin/not-found.tsx` — admin 404 (pages: see "Admin A1").
- `(shop)/dev/ui/page.tsx` — dev-only UI preview (404 in production via proxy + page check, noindex, D-193).
- `(shop)/[...rest]/page.tsx` — catch-all → `notFound()` (our 404 for unknown storefront URLs).
- `admin/[...rest]/page.tsx` — catch-all → `notFound()` (admin 404).

## src/types/
- `components/error-boundary.ts` — `ErrorBoundaryProps`.
- `theme/theme.ts` — `Theme`. `store/ui.ts` — ui store state/actions.
- `components/ui/*.ts` — prop types per ui component; `components/shared/` — ThemeToggle, skeletons, ErrorView; `components/pages/dev-ui.ts`; `hooks/overlay.ts`.

## src/styles/
- `globals.css` — imports Tailwind + the partials below.
- `tokens.css` — light tokens in `@theme` (colours, type scale, radius, shadows, containers, easing) + plain vars (durations, z-index, Bengali line-height scale) (D-189).
- `tokens-dark.css` — `[data-theme="dark"]` overrides (D-182, D-188).
- `base.css` — `dark` custom variant, page colours, focus ring, reduced motion.
- `utilities.css` — `caps` (off for Bengali), `px-gutter`, `py-section`, `scrollbar-none` (D-205), `defer-render` (`content-visibility: auto`, D-222).
- `animations.css` — loader dot + skeleton pulse keyframes.
- `overlays.css` — scroll lock, `<dialog>` open/close animations per side, popover base + hidden state.
- `range.css` — slider track fill and thumbs. `accordion.css` — `<details>` open/close animation with fallbacks (D-205). `popover.css` — popover position + open/close motion; `tabs.css` — sliding underline, panel slide + height (D-206).

## src/components/
- `shared/theme-script/` — `ThemeScript`: fixed no-flash inline script in both root layouts (D-185, D-186).
- `shared/loader/` — `Loader` (fullscreen / section / inline), the only loader (§6).
- `ui/visually-hidden/`, `ui/skeleton/`, `ui/badge/`, `ui/card/` — batch 1 primitives.
- `ui/button/` — `Button` (+ `ButtonLink`, `NativeButton`, `ButtonContent`, `button-classes.ts`, `is-link-props.ts`).
- `ui/icon-button/` — `IconButton` (reuses Button classes).
- `ui/icon/` — `Icon` (own SVG set, D-196); `ui/price-tag/` — `PriceTag` (D-197).
- `ui/field/` — `FieldShell` + `control-classes.ts`; `ui/input/`, `ui/textarea/` — text controls.
- `ui/choice/` — shared row/text for `ui/checkbox/`, `ui/radio/` (Radio, RadioGroup), `ui/switch/`.
- `ui/swatch/` — `Swatch` (+ `SwatchColour`, SVG fill); `ui/quantity-stepper/` — `QuantityStepper`.
- `ui/dialog/` — `DialogHeader`; `ui/modal/`, `ui/drawer/` — native `<dialog>` (D-190).
- `ui/popover/`, `ui/tooltip/`, `ui/dropdown/` (+ `DropdownItemView`), `ui/select/` (+ `SelectOptions`; trigger is `ui/field/FieldTrigger`).
- `ui/tabs/` (`Tabs` client, `TabLinks` server, `TabIndicator`, `TabsPanels`, `TabLinksPanel`), `ui/accordion/` (native `<details>`), `ui/pagination/` (+ `PageStep`, `PageNumbers`), `ui/rating/` (`RatingDisplay`, `RatingInput`, `Star`).
- `ui/slider/` (`Slider`, `RangeSlider`), `ui/carousel/`, `ui/calendar/` (+ `CalendarGrid`), `ui/date-picker/`.
- `shared/theme-toggle/` — `ThemeToggle` (icon | row, D-187). `shared/skeleton/` — product card/grid/detail, cart, list skeletons. `shared/error-view/` — `ErrorView` (page | section).
- `pages/dev-ui/` — preview shell, section (light | dark panels), row, `preview-sections.tsx` + `preview-sections-more.tsx` (section lists), `preview-labels.ts` (label functions from {n} templates), `sections/` (server previews), `demos/` (client demo leaves) (D-193).
- `README.md` — ui/shared catalogue.

## src/hooks/common/ (M1)
- `use-disclosure.ts`, `use-dialog-element.ts`, `use-anchored-popover.ts`, `use-menu.ts`, `use-listbox.ts`, `use-tooltip.ts`, `use-tabs-keyboard.ts`, `use-range-fill.ts`, `use-carousel.ts`, `use-calendar.ts`, `use-tab-indicator.ts`, `use-slide-direction.ts`, `use-auto-height.ts`, `use-sheet-drag.ts` — see HOOKS.md.
- `src/hooks/theme/use-theme.ts`, `src/hooks/store/use-ui-store.ts`.

## src/store/ (M1)
- `ui/ui-store.ts` (module-level, devtools in dev only), `ui/ui-selectors.ts`.

## Tests (root `tests/`, D-198)
- `vitest.config.mts`, `tests/setup/vitest.setup.ts` — Vitest + jsdom + jest-dom.
- `tests/unit/theme/` — contrast (both themes, reads the CSS files) and theme-script tests.
- `tests/unit/ui/` — Button, IconButton, Loader, Skeleton, PriceTag, text fields, choices, QuantityStepper, Modal, Select, Dropdown, Tooltip, Tabs, Accordion, Pagination, Rating, Slider, Calendar, DatePicker, ThemeToggle, ErrorView; `tests/unit/lib/` — formatMoney, pageRange, fill; `tests/unit/pricing/`, `tests/unit/date/`.
- `tests/helpers/` — contrast ratio, token reader.
- `playwright.config.ts` (`PLAYWRIGHT_PORT` to reuse a running dev server), `tests/e2e/dev-ui-a11y.spec.ts` — axe WCAG 2.2 AA per preview section; `tests/e2e/overlays.spec.ts` — Modal/Drawer/Select/Dropdown/Popover in a real browser, native and fallback popover; `tests/e2e/theme.spec.ts` — theme persists, applied before paint, follows other tabs; `tests/e2e/tabs-accordion.spec.ts` — tab rows without scrollbar/vertical overflow (en/bn, 360 and 1280 px), accordion 300 ms and reduced motion (D-205); `motion.spec.ts` — tab slide, URL tabs, popover close, reduced motion; `drawer.spec.ts` — auto drawer at 360/1280 px, no shift (D-206); `sheet-swipe.spec.ts` — swipe-to-close with touch emulation; `mobile-width.spec.ts` — no sideways overflow at 360 px, compact pagination (D-207).

## M2 (2026-12-05, D-208–D-211)
- `src/messages/en/{common,errors,header,menu,footer,seo}.json` — English dictionaries (unit test: every namespace loads, no empty text; D-238). `src/types/i18n/messages.ts`.
- `src/lib/i18n/` — `message-loaders.ts`, `get-dictionary.ts` (server, `getDictionary(namespace)`).
- `src/lib/routing/` — `match-route-pattern.ts`, `classify-path.ts`; `src/config/routes/route-patterns.ts` — every storefront route pattern (404 check).
- `src/config/fonts/fonts.ts` — Inter only: basic-Latin cut (preloaded) + rest of Latin (`next/font/local`, files in `src/config/fonts/files/`). `src/config/fonts/font-variables.ts` — the `<html>` font classes. `src/lib/seo/build-metadata.ts`, `build-llms-txt.ts`; `src/config/seo/robots-rules.ts`.
- `src/app/icon.svg` — placeholder icon (D-212).
- `(shop)/page-not-found/page.tsx` (static 404 the proxy serves); `(shop)/layout.tsx` — skip link, header, `<main id="main">`, footer.
- Data slice: `src/types/api/{result,content}.ts`, `src/types/data-source/request.ts`, `src/types/mocks/{handler,navigation}.ts`; `src/lib/http/{create-http-client,server-public-http,normalize-error}.ts`; `src/lib/data-source/{resolve-data-source,call-data-source}.ts` (the only mock switch); `src/mocks/{router.ts,helpers/{respond,localize}.ts,handlers/content/get-navigation.ts,data/content/{navigation-men,navigation-women,navigation-juniors,announcement}.ts}`; `src/services/content/get-navigation-cached.ts`; `src/constants/catalog/audiences.ts`, `src/lib/catalog/is-audience.ts`.
- Components: `layout/{skip-link,announcement-bar,header,menu,footer}/`; `shared/{nav-link,form,not-found-view}/`; `ui/icon-button/` (+ `IconButtonGlyph`, `icon-button-classes.ts`, `is-icon-link-props.ts`); `ui/drawer` `nav` side; `ui/dialog/DialogHeader` `closePosition`.
- Hooks: `hooks/navigation/{use-site-menu,use-close-on-link-click}.ts`, `hooks/common/{use-hide-on-scroll,use-hydrated}.ts`, `hooks/i18n/{use-error-messages}.ts`, `hooks/form/use-form-field.ts`, `hooks/newsletter/use-newsletter-form.ts`.
- `src/validations/newsletter-schema.ts`; `src/types/forms/newsletter.ts`; `src/types/components/{layout/{navigation,footer},shared/form}.ts`; `src/types/hooks/navigation.ts`.
- `src/lib/date/get-current-year-cached.ts` (footer year).
- Styles: `marquee.css`, `drawer.css` (split from `overlays.css`).
- ESLint: `no-restricted-imports` blocks `@/mocks` except in the resolver and `src/mocks/**`.
- Tests: `tests/unit/i18n/`, `tests/unit/lib/route-patterns.test.ts`, `tests/unit/seo/build-metadata.test.ts`, `tests/unit/data/{mock-navigation,normalize-error}.test.ts`; e2e `i18n-404`, `shell-menu`, `shell-header`, `shell-a11y`, `seo-files`.

## M3 data layer (2026-12-06, D-213, D-214)
- `src/validations/api/` — contract Zod schemas (common, query helpers, catalog/, search/, content/, newsletter); types in `src/types/api/` are `z.infer` of these.
- `src/lib/data-source/` — `fetch-envelope`, `call-data-source(-with-meta)` (Zod check; mismatch → INTERNAL, logged as paths/codes only), `resolve-data-source` (only mock switch).
- `src/lib/cache/` — `cache-tags` (§9 names), `settle-cache-life`.
- `src/lib/http/` — client instance, request interceptor, retry policy, `client-request`, `to-result`.
- `src/lib/api-proxy/` — public-read allowlist + forwarding helpers for (route file gone, D-297).
- `src/lib/api-handlers/` — newsletter subscribe. `src/lib/security/` — origin, hashing. `src/lib/rate-limit/` — Upstash / no-op limiters, client IP.
- `src/services/{catalog,content,search,newsletter}/` — cached server reads + client calls.
- `src/mocks/` — router, routes, helpers/, data/catalog (120 products, categories, size guides, flash sale), data/content, handlers/.
- (route file gone, D-297).
- `public/mock/{products,banners}/` — placeholder photos (the script that drew them is gone, D-307).
- Tests: `tests/unit/{data,mocks,security}/`, `tests/helpers/{mock-router,contract}.ts`, `tests/e2e/newsletter.spec.ts`.

## M3 review + M4 batch 0 (2026-12-06, D-215, D-216)
- `src/instrumentation-client.ts` — starts the invisible BotID check for `BOT_PROTECTED_ROUTES`.
- `src/config/security/bot-protected-routes.ts` — routes BotID protects (newsletter, Basic).
- `src/lib/security/bot-check.ts` — `isBotRequest(level)`: BotID verdict on Vercel, always false elsewhere.
- `src/types/security/bot-check.ts` — `BotProtectedRoute`, `BotCheckLevel`.
- `tests/unit/security/newsletter-handler.test.ts` — bot 403, global cap 429, repeat email 204.
- `tests/helpers/animations.ts` — `animationsSettled(locator)` for e2e instead of fixed sleeps.
- `playwright.config.ts` — `prod` project (fresh build, port 3100) + `dev` projects (UI preview specs, `@dev-only` tests).
- `vitest.config.mts` — `fsModuleCache: false` (overlapping runs).
- `docs/BACKEND-HANDOFF.md` — the whole backend contract in one file, to send to the backend developer.
- `docs/LAUNCH-BACKEND-CHECKLIST.md` — backend status per endpoint.
- `docs/plan/13-m4-catalog-pages.md` — M4 plan (waiting for approval).

## M4 batches 1–6 (2026-12-06, D-217, D-218)
- `src/constants/catalog/`: `listing.ts` (facet keys, views, default sorts, page cap), `listing-grid.ts` (grid classes, image sizes, debounce), `product-sorts.ts` (+ `CATEGORY_SORTS`).
- `src/lib/params/listing/`: read-param, parse-code-list, parse-price-range, parse-listing-params, serialize-listing-params, to-product-query, restored-pages, listing-url, params-from-search.
- `src/lib/seo/json-ld/`: absolute-url, breadcrumb-list, item-list, website, serialize-json-ld.
- `src/lib/catalog/`: product-card-labels, listing-labels, rail-query, category-paths, category-breadcrumbs.
- `src/components/shared/`: `json-ld/JsonLd`, `breadcrumbs/Breadcrumbs`, `product-card/` (ProductCard, Media, Badges), `product-rail/` (ProductRail, RailCarousel C), `content-sections/` (ContentSections, hero-banner/, TileGrid, TabbedRail, RailTabs C, ProductRailSection), `listing/` (ListingToolbar, DensityToggle C, filter-drawer/ C parts, ListingResults, ListingResultsView, ListingGrid C, LoadMore C, PageLinks, EmptyResults), `skeleton/ProductCardSkeleton` (4:5).
- `src/components/layout/menu/MenuCollectionTiles.tsx`.
- `src/components/pages/home/HomeContentView.tsx`; `src/components/pages/category/` (CategoryView, CategoryPageView, LandingView, sections/CategoryHeader, sections/SubCategoryTabs).
- `src/app/(shop)/c/[...slug]/page.tsx`; `src/app/(shop)/page.tsx` (home view).
- `src/store/listing/` (create-listing-store, listing-selectors); `src/store/provider/` (listing-store-context, ListingStoreProvider C).
- `src/hooks/listing/` (use-listing-params, use-listing-navigation, use-filters, use-price-range, use-load-more, use-added-cards); `src/hooks/store/use-listing-store.ts`; `src/hooks/common/` (use-selected-tab, use-debounced-callback).
- `src/services/catalog/list-products.ts` (client).
- `src/types/`: params/listing, seo/json-ld, routes/category, store/listing(+provider), hooks/listing, components/shared/{product-card, content-sections, listing, listing-filters, listing-results}, components/pages/{home, category}.
- `src/messages/en/catalog.json`; `src/styles/tokens.css` (on-image, image-scrim), `utilities.css` (gap-section, pb-section).
- Tests: unit `params/listing-params`, `seo/json-ld`, `catalog/product-card`; e2e `catalog-listing.spec.ts`, `catalog-a11y.spec.ts`. `vitest.config.mts`: lower-case drive guard.

## M4 review + batches 7–8 (2026-12-07, D-219, D-220)
- Real 404: `src/lib/proxy/{check-catalog-item,not-found-response}.ts`, `src/lib/catalog/{find-catalog-item,leave-missing-item}.ts`, `src/services/catalog/{catalog-memory,get-product-index,get-category-tree}.ts`, `src/services/catalog/get-product-index-cached.ts`, `src/validations/api/catalog/product-index-schema.ts`, `src/mocks/handlers/catalog/get-product-index.ts`.
- Cache: `src/lib/cache/settle-cache-life.ts` (NOT_FOUND kept), `is-immediate-tag.ts`.
- Flash sale: `src/components/pages/home/sections/flash-sale/` (FlashSaleStrip, FlashSaleCountdown C, CountdownUnit), `src/hooks/flash-sale/use-countdown.ts`, `src/services/content/fetch-server-time.ts`, `src/lib/date/{split-duration,format-date-time}.ts`, `src/lib/text/{format-two-digits,slide-label}.ts`.
- Product page: `src/app/(shop)/p/[slug]/page.tsx`; `src/components/pages/product/`: ProductView, `gallery/` (C), `purchase/` (C: PurchasePanel, SelectedPurchase, view, ColourPicker, SizePicker), `drawers/` (DrawerTrigger C, InfoDrawer C, InfoRow), `info/` (server: DeliveryInfo, InfoList), `sections/` (PurchaseSection, InfoRows, ProductDescription, RelatedProducts).
- Shared: `src/components/shared/size-guide/` (see the next section). Hooks: `src/hooks/product/`. Params: `src/lib/params/product/`. Logic: `src/lib/catalog/{variant-state,default-detail,product-breadcrumbs,is-hex-colour}.ts`, `src/lib/seo/json-ld/product.ts`. Constants: `catalog/product-drawers.ts`. Messages: `product.json`.
- Types: `types/{params,hooks,components/pages}/product.ts`, `types/components/shared/size-guide.ts`.
- Tests: unit `catalog/variant-state`, `date/flash-sale-time`; e2e `created-items`, `flash-sale`, `product-page`, `layout-shift`; `tests/stubs/stub-backend.mjs`.

## M4 review 2 + batches 9–10 (2026-12-07, D-221)
- Size guide: `src/components/shared/size-guide/` (SizeGuidePanel, SizeMeasurements C, MeasurementTable, GarmentDiagram); `src/hooks/size-guide/use-selected-size.ts`; `src/constants/catalog/{size-guide,size-diagrams}.ts`; `src/lib/catalog/{cm-to-inch,measure-letter}.ts`; `src/types/catalog/size-guide.ts`, `types/hooks/size-guide.ts`; mock `data/catalog/size-guides/{index,measurements,size-tables}.ts`, `helpers/size-guide-id.ts`.
- Size guide page: `src/app/(shop)/size-guide/page.tsx`, `src/components/pages/size-guide/SizeGuideView.tsx`, `src/services/catalog/get-all-size-guides.ts`.
- Lightbox: `src/components/ui/lightbox/` (Lightbox C, LightboxSlides, LightboxArrows); `src/hooks/common/{use-open-lightbox,use-lightbox-track}.ts`; `src/lib/dom/{zoom-math,photo-zoom,photo-gestures,photo-touch}.ts`; `src/styles/lightbox.css`; `src/types/components/ui/lightbox.ts`, `types/dom/zoom.ts`; `pages/product/gallery/GalleryPhoto.tsx`.
- Search: `src/app/(shop)/search/page.tsx`; `src/components/pages/search/` (SearchView, sections/SearchResults); `src/components/features/search/` (`launcher/` SearchLauncher C — own folder so RHF stays off other pages, D-222; SearchDialog C, SearchField C, SearchPageForm C, SearchSuggestions, SuggestedCategories, SuggestedProducts); `src/hooks/search/`, `src/hooks/store/use-search-store.ts`, `src/store/search/`; `src/lib/params/search/{parse-search-text,search-url}.ts`; `src/lib/catalog/merge-pages.ts`; `src/lib/api-proxy/too-many-requests.ts`; `src/services/search/search-page.ts`; `src/validations/search-form-schema.ts`; `src/constants/search/search.ts`; `search` types in `types/{forms,store,hooks}` and `types/components/{features,pages}`; `messages/*/search.json`.
- Content pages: `src/app/(shop)/[page]/page.tsx`; `src/components/pages/content/` (ContentView, sections/ContentBlocks, sections/FaqSection); `src/components/shared/simple-page/` (SimplePage, JumpLinks); `src/constants/content/content-pages.ts`; `src/lib/content/is-content-page.ts`; `src/lib/date/format-long-date.ts`; `src/lib/seo/json-ld/faq-page.ts`; `types/components/pages/content.ts`, `types/components/shared/simple-page.ts`; `messages/*/content.json`.
- Sitemap and llms.txt: `src/services/seo/{get-sitemap,list-sitemap-ids,list-llms-links}.ts`; `src/services/content/content-pages-memory.ts`; `src/lib/seo/sitemap/{sitemap-entries,sitemap-ids,sitemap-file,sitemap-file-xml,sitemap-index-xml}.ts`; `src/lib/seo/build-robots-txt.ts`; `src/lib/api-handlers/seo/{seo-file,robots-txt,sitemaps,llms-txt}.ts`; `src/lib/proxy/seo-addresses.ts` (D-299); `src/constants/seo/sitemap.ts`; `types/seo/{sitemap,seo-file,llms}.ts`.
- Loaded on first use: `src/lib/form/lazy-resolver.ts`, `src/lib/catalog/load-listing-page.ts`; `src/lib/dom/page-loaded.ts` (flash-sale clock waits for the page), `src/lib/dom/next-task.ts`, `src/lib/flash-sale/load-server-time.ts` (D-222).
- Newsletter: `src/components/layout/footer/newsletter/` (NewsletterForm = plain HTML form, NewsletterFormLive C, NewsletterFields); `src/hooks/newsletter/use-newsletter-loader.ts`; `src/lib/dom/when-near.ts` (D-222).
- Numbers: `src/lib/text/local-digits.ts`, `format-number.ts` (fast path), `format-two-digits.ts`; test `tests/unit/lib/format-number.test.ts`.
- Lighthouse CI (D-223): `lighthouse/{shared,lighthouserc.mobile,lighthouserc.desktop}.cjs`; `scripts/lighthouse/serve-h2.mjs` (next start + HTTP/2 front); `.github/workflows/lighthouse.yml`; npm `lighthouse:mobile`, `lighthouse:desktop`.
- Tests: unit `lib/zoom-math`, `params/search-params`, `seo/sitemap`; e2e `lightbox`, `lightbox-touch`, `search`, `content-pages`.

## M5 batch 1 (2026-12-15, D-226–D-228)
- `src/config/env-rules.ts` — rules between env vars (production = Vercel production or `APP_ENV=production` (D-301), refuses mocks; preview on mocks needs Upstash; dev-only mock knobs); `src/types/config/env.ts`. New env: `MOCK_OTP_CODE`, `MOCK_ACCESS_TTL_S` (`env-fields.ts`, `.env.example`).
- Mock store: `src/mocks/store/{mock-store,file-store,redis-store,store-key,record-schemas}.ts`; types `src/types/mocks/{store,auth}.ts`. Resolver passes the store config (`resolve-data-source.ts`); handlers get `store` and `settings` in their context.
- Mock auth helpers: `src/mocks/helpers/{secure-token,tokens,token-rotation,users,device-session}.ts` (`password-hash` removed, D-240); demo accounts `src/mocks/data/users.ts`.
- Auth contract: `src/validations/api/auth/{fields,user-schema,logout-schema,otp-schemas}.ts` (login/password schemas removed, D-240); `src/types/api/auth.ts`.
- Tests: `tests/unit/config/env-environments.test.ts`, `tests/unit/mocks/{mock-store,mock-users,mock-tokens}.test.ts`, `tests/unit/data/auth-contract.test.ts`; `tests/helpers/mock-router.ts` uses a temp-folder store.
- Demo pages gate (D-229): `src/constants/demo/demo-routes.ts`, `src/lib/demo/is-demo-enabled.ts`, `src/types/config/demo.ts`; `proxy.ts` 404s `/demo/*` unless enabled; route pattern `demo/mailbox`; robots `/demo/`; test `tests/unit/config/demo-gate.test.ts`.

## M5 batch 2 (2026-12-15)
- Routes: (route file gone, D-297) → logic in `src/lib/api-handlers/auth/{logout,refresh,me}.ts` (password `login` removed, D-240).
- Cookies: `src/constants/auth/cookie-names.ts` (`at`, `rt`, `sx`), `src/config/auth/cookies.ts` (attributes; Secure from the site URL), `src/lib/auth/{set-auth-cookies,clear-auth-cookies,read-auth-cookies,backend-auth-headers}.ts`.
- Shared handler pieces: `src/lib/api-proxy/{guard-state-change,validation-failed}.ts` (origin + BotID; 422 shape), also used by the newsletter handler.
- Backend ↔ BFF contract: `src/validations/api/auth/token-schemas.ts`, `src/types/api/auth-backend.ts`. BotID Deep route in `bot-protected-routes.ts` (the password-login limit and route were removed, D-240).
- Mock: `src/mocks/handlers/auth/{refresh,logout,me}.ts` (`login`, `dummy-password` removed, D-240); `revokeByRefreshToken` in `token-rotation.ts`.
- Tests: `tests/unit/mocks/mock-auth-handlers.test.ts`, `tests/unit/security/{auth-otp-verify-handler,auth-session-handlers}.test.ts`, helper `tests/helpers/auth-handler-mocks.ts`; e2e `tests/e2e/auth-api.spec.ts`.

## M5 batch 3 (2026-12-16)
- Refresh layer: `src/lib/http/response-interceptor.ts` (401 TOKEN_EXPIRED → bucket; UNAUTHENTICATED with `sx` → expired), `src/lib/http/refresh/{bucket,single-flight,refresh-call,cross-tab-lock,session-stamp}.ts`; `client-http.ts` wires the interceptor. Axios `retried` flag: `src/types/http/axios.d.ts`; `src/types/http/refresh.ts`.
- Session store: `src/store/session/{session-store,session-selectors,session-outside}.ts`, `src/hooks/store/use-session-store.ts`, `src/types/store/session.ts`.
- Cross-tab: `src/lib/auth/broadcast.ts` (BroadcastChannel "auth"), Web Lock "auth-refresh"; `src/types/auth/broadcast.ts`; constants `src/constants/auth/session.ts`.
- Expiry: `src/lib/auth/{end-expired-session,login-url}.ts`, `src/hooks/auth/use-session-watcher.ts`, service `src/services/auth/logout.ts`.
- Tests: `tests/unit/http/{refresh-bucket,bucket-wait,session-watcher}.test.ts`, helper `tests/helpers/fake-api.ts`.

## M5 batch 4 (2026-12-16)
- Replay safety + lock fallback (D-235): `src/lib/http/refresh/{replay-guard,broadcast-lock}.ts`; `cross-tab-lock.ts` chooses Web Locks → BroadcastChannel → single tab; `clientRequest({ idempotencyKey })`.
- Auth store: `src/store/auth/{create-auth-store,auth-selectors}.ts`, `src/store/provider/{AuthStoreProvider.tsx,auth-store-context.ts}`, `src/hooks/store/use-auth-store.ts`, `src/types/store/auth.ts`, `src/constants/auth/auth-status.ts`.
- ui store additions: `src/store/ui/{ui-feedback-slice,ui-outside}.ts`, `src/types/store/ui-feedback.ts`, `src/validations/store/persisted-ui-schema.ts`, `src/constants/auth/login-prompts.ts`.
- Hooks: `src/hooks/auth/{use-auth-sync,use-hydrate-auth,use-broadcast-auth,use-refresh-overlay,use-login-prompt,use-prompt-claim}.ts`, `src/hooks/ui/use-toasts.ts`, `src/hooks/common/{use-delayed-flag,use-text-field-focus,use-escape-key}.ts`; helpers `src/lib/auth/is-prompt-dismissed.ts`, `src/lib/dom/is-text-field.ts`; service `src/services/auth/get-me.ts`.
- Components: `src/components/shared/{toast,login-prompt}/`, `src/components/features/session/`; wired in `src/app/(shop)/layout.tsx`. Text: `src/messages/en/auth.json`.
- Tests: `tests/unit/http/replay-and-locks.test.ts`, `tests/unit/auth/{auth-sync,login-prompt}.test.tsx`, `tests/unit/ui/toaster-overlay.test.tsx`, `tests/helpers/auth-store-wrapper.tsx`.

## English-only refactor (D-238)

- `src/app/(shop)/` — storefront routes (moved from `src/app/[locale]/`).
- `src/lib/proxy/legacy-locale-redirect.ts` — `/en/*`, `/bn/*` → 308 to the same path without the prefix, query kept.
- Tests: `tests/unit/proxy/legacy-locale-redirect.test.ts`, `tests/unit/lib/reserved-route-names.test.ts` (content slugs vs top-level routes), `tests/e2e/redirects.spec.ts`, `tests/e2e/not-found.spec.ts` (replaces `i18n-404.spec.ts`).
- Removed: `src/messages/bn/`, `shared/locale-switcher/`, `constants/{locales,locale-names}.ts`, `constants/dev-ui/{preview-copy,preview-copy-bn,preview-more,preview-more-bn}.ts`, `hooks/i18n/use-locale-options.ts`, `lib/i18n/{get-locale,negotiate-locale,switch-locale-path,is-locale}.ts`, `lib/text/local-digits.ts`, `mocks/helpers/localize.ts`, `types/i18n/locale.ts`, `types/routes/category.ts`, `types/components/shared/locale-switcher.ts`, `validations/api/locale-schema.ts`, `tests/unit/i18n/negotiate-locale.test.ts`, `tests/e2e/i18n-404.spec.ts`.
## M5 batch 5 + passwordless rework (2026-12-17, D-239, D-240)
- `src/app/(shop)/{login,demo/mailbox}/page.tsx` — sign-in (noindex) and the demo mailbox (mocks outside production only). `/register` → 308 `/login` in `next.config.ts`.
- (route file gone, D-297) → `src/lib/api-handlers/auth/{otp-send,otp-verify,check-limits,limit-keys,otp-global-limits}.ts` (SMS and email caps apart; used-up cap → 503 `OTP_UNAVAILABLE`).
- `src/lib/auth/` — `auth-forward-headers.ts` (adds the demo mailbox id), `safe-return-to.ts`, `parse-login-reason.ts`, `to-bd-phone.ts`, `to-otp-target.ts`, `otp-address-of.ts` (phone or lower-case email), `auth-error-text.ts`, `schema-loaders.ts`.
- `src/lib/security/is-common-password.ts` + `data/common-passwords.txt` (SecLists, MIT) + `data/common-passwords.NOTICE.txt` — kept for the future admin login only (D-241); no caller yet.
- `src/lib/proxy/demo-mailbox-cookie.ts`; `src/constants/demo/demo-mailbox.ts`.
- Mock: `src/mocks/handlers/auth/{otp,otp-finish}.ts`, `src/mocks/handlers/demo/get-mailbox.ts`; `src/mocks/helpers/{mailbox,otp-codes,user-sessions}.ts`; `src/mocks/store/flow-schemas.ts`.
- `src/services/auth/otp.ts` (`sendOtp`, `verifyOtp`); `src/services/demo/get-demo-mailbox.ts` (server).
- `src/validations/auth/login-form-schemas.ts` (contact + code); `src/validations/api/auth/{otp-schemas,logout-schema,mailbox-schemas}.ts`.
- `src/hooks/auth/` — `use-otp-login` (super), `use-contact-form`, `use-code-form`, `use-otp-step`, `use-after-login`, `use-account-link`; `src/hooks/form/use-lazy-zod-resolver.ts`.
- `src/components/shared/form/{CheckboxField,PhoneField,OtpField,FormAlert}.tsx`; `src/components/features/auth/{AuthCard,CodeStep}.tsx`; `src/components/layout/header/AccountLink.tsx`.
- `src/components/pages/login/` — `LoginView`, `forms/{OtpLoginForm,ContactStep,ChannelTabs}`, `sections/LoginNotice`; `src/components/pages/demo-mailbox/…`.
- Types: `src/types/forms/auth.ts`, `src/types/api-handlers/auth-action.ts`, `src/types/mocks/auth-flows.ts`, `src/types/components/{features/auth,pages/auth,pages/login,pages/demo-mailbox,layout/header}.ts`.
- `/dev/ui` fix: `src/components/pages/dev-ui/demos/DateDemos.tsx` reads "today" only after hydration (`useHydrated`).
- Tests: `tests/unit/mocks/mock-auth-otp-flows.test.ts`, `tests/unit/security/{auth-action-handlers,auth-otp-verify-handler,common-password,otp-global-limits}.test.ts`, `tests/unit/auth/{auth-helpers,contact-form-schema}.test.ts`, `tests/unit/proxy/demo-mailbox-cookie.test.ts`, `tests/e2e/auth-{login,login-page,api}.spec.ts`, helpers `tests/helpers/{mock-mailbox,demo-mailbox-e2e,otp-api-e2e}.ts`.
- Removed (D-240): pages `register`, `forgot-password`, `reset-password`, `verify-email`; routes `api/auth/{login,register,password/*,email/*}`; handlers `forward-auth-action`, `email-actions`, `login`, `password-too-common`; mocks `handlers/auth/{login,register,password,email}`, `helpers/{password-hash,dummy-password,one-time-links,pending-registration}`; `PasswordField`, `EmailActionFields`, `AuthDone`, `AuthAltLink`, `EmailLoginForm`, `OtherWays`, `PhoneStep`, `PhoneLoginForm`; hooks `use-phone-login`, `use-phone-form`, `use-email-login`, `use-email-action-form`, `use-forgot-password`, `use-reset-password`, `use-resend-verification`, `use-verify-email`, `use-register`, `use-register-form`, `use-password-visibility`; `services/auth/{login,account-actions}`, `lib/auth/read-link-token`, `validations/api/auth/password-schemas`, `validations/auth/register-form-schema`; tests `mock-auth-email-flows`, `register-form-schema`, `auth-login-handler` (now `auth-otp-verify-handler`), `e2e/auth-register.spec.ts`.
## M5 batch 7 — Google / Facebook (2026-12-17, D-243)
- (route file gone, D-297) → `src/lib/api-handlers/auth/{oauth-guard,oauth-start,oauth-callback,oauth-outcome,oauth-rejected}.ts`.
- `src/lib/auth/{pkce,oauth-enabled,oauth-redirect-uri,oauth-tx-cookie,oauth-login-url,oauth-start-href,parse-oauth-notice}.ts`.
- `src/constants/auth/oauth.ts`; `src/types/auth/oauth.ts`; `src/validations/api/auth/oauth-schemas.ts`; `oauthTx` in `src/config/auth/cookies.ts`; `oauthEnvFields` in `src/config/env-fields.ts`; `oauth` rule in `src/constants/security/rate-limits.ts`.
- Mock: `src/mocks/handlers/auth/{oauth,oauth-finish}.ts`, `src/mocks/handlers/demo/get-oauth-choices.ts`, `src/mocks/helpers/oauth-codes.ts`, `src/types/mocks/oauth.ts`; user records gain `providers`.
- `src/app/(shop)/demo/oauth/[provider]/page.tsx` + `src/components/pages/demo-oauth/` + `src/services/demo/get-demo-oauth-choices.ts` (server) — demo provider page, mocks outside production only.
- `src/components/pages/login/sections/{OauthButtons,OauthButtonList}.tsx`; `LoginNotice` shows OAuth notices; types in `src/types/components/pages/{login,demo-oauth}.ts`.
- Tests: `tests/unit/mocks/mock-auth-oauth.test.ts`, `tests/unit/auth/oauth-helpers.test.ts`, `tests/unit/security/oauth-{start,callback}-handler.test.ts`, helper `tests/helpers/oauth-handler-requests.ts`, `tests/e2e/auth-oauth.spec.ts`.
## M5 batch 8 — account, protection, 403 (2026-12-17, D-246, D-247)
- `src/app/(shop)/account/page.tsx` → `src/components/pages/account/` (`AccountView`; `sections/{AccountDetails,AccountRow,LogoutButton}`; `rows/{NameRow,ContactRow}`; `forms/{NameForm,AddContactForm}`).
- `src/app/(shop)/forbidden/page.tsx` → `src/components/pages/forbidden/ForbiddenView.tsx` (served with 403 by proxy.ts).
- (route file gone, D-297) → `src/lib/api-handlers/account/{profile-update,contact-send,contact-verify,access-token-of,account-headers}.ts`; `src/lib/api-handlers/auth/{refresh-redirect,otp-unavailable}.ts`; `GET` added to (route file gone, D-297).
- `src/lib/proxy/auth-gate.ts`; `src/lib/proxy/not-found-response.ts` now also serves `/forbidden` (403) via `statusPageResponse`.
- `src/lib/auth/{require-user,refresh-url,oauth-redirect-origin}.ts`; `loadNameSchema` in `schema-loaders.ts`.
- `src/validations/api/account/{profile-schemas,contact-schemas}.ts`, `src/validations/account/name-form-schema.ts`; types `src/types/api/account.ts`, `src/types/forms/account.ts`, `src/types/hooks/account.ts`, `src/types/components/pages/account.ts`.
- `src/services/account/{update-profile,contact}.ts`; hooks `src/hooks/account/{use-account-user,use-name-edit,use-add-contact,use-logout}.ts`.
- Mock: `src/mocks/handlers/account/{profile,contact}.ts`, `src/mocks/helpers/{bearer-user,contact-owner}.ts`, `src/mocks/routes-auth.ts` (auth/account/demo routes split out of `routes.ts`).
- Tests: `tests/unit/proxy/auth-gate.test.ts`, `tests/unit/security/{refresh-redirect-handler,account-handlers}.test.ts`, `tests/unit/mocks/mock-account.test.ts`, `tests/unit/auth/{oauth-redirect-origin,oauth-enabled}.test.ts`, `tests/e2e/account{,-protection}.spec.ts`, helper `tests/helpers/account-e2e.ts`.
## Batch 8 fixes + CSP (2026-12-17, D-248, D-249)
- `src/config/next/csp.ts` — storefront CSP (D-086 A), added in `security-headers.ts`; `src/instrumentation-client.ts` sets Zod `jitless` (no `new Function` probe under the CSP).
- `src/constants/theme/theme-script.ts` also marks `<html data-session>` (D-249); CSS rule in `src/styles/base.css`.
- `src/components/pages/login/forms/LoginGate.tsx` + `src/hooks/auth/use-login-continue.ts` — /login with a live session moves on to returnTo (or /account).
- `src/components/features/session/PrivateArea.tsx` + `src/hooks/auth/use-private-visible.ts` — private page content hidden once signed out; `src/lib/auth/is-private-path.ts` (proxy + broadcast); `use-broadcast-auth.ts` sends private pages to login on another tab's logout.
- `src/lib/auth/broadcast.ts` — one BroadcastChannel per tab (a tab never hears its own messages); `end-expired-session.ts` keeps /login's own returnTo.
- Tests: `tests/unit/config/csp.test.ts`, theme-script session test, `tests/e2e/{csp,account-session}.spec.ts`.

## Admin A1 (2026-12-17, D-250–D-253)
- `tests/helpers/e2e-spec-groups.ts` — which specs run in the admin / dev Playwright projects (D-256); `tests/unit/config/{admin-preview,env-empty}.test.ts` (D-254, D-255).
- Constants/config: `src/constants/admin/*`, `src/config/admin/{role-matrix,cookies,nav}.ts`, `src/config/next/admin-{csp,headers}.ts`.
- Proxy: `src/lib/proxy/{admin-proxy,admin-gate,admin-ip-allowed,is-internal-admin-status-page}.ts`; `not-found-response.ts` gains `{ admin }`.
- Lib: `src/lib/admin/*` (cookies, permissions, require-staff/permission, overview period, formatting), `src/lib/admin/http/*` (axios + refresh with Web Lock), `src/lib/admin/session/*`, `src/lib/api-handlers/admin/*`.
- Routes: `src/app/admin/{(auth),(console),page-not-found,session}` (staff calls through `callStaff`, D-297; the admin robots.txt is gone).
- Mocks: `src/mocks/admin/{staff,auth,audit,overview}/*`, `src/mocks/routes-admin.ts`.
- UI: `src/components/{layout/admin,shared/admin,pages/admin-login,pages/admin-errors,pages/admin-overview}`, `shared/form/PasswordField.tsx`.
- State: `src/store/admin/{session,ui}`, `src/store/provider/AdminSessionProvider.tsx`; hooks `src/hooks/admin/*`.
- Types: `src/types/{admin,api/admin}/*`, `src/types/{forms,hooks,store}/admin.ts`. Validations: `src/validations/{admin,api/admin}/*`. Text: `src/messages/en/admin.json`.
- Tests: `tests/unit/{admin,mocks,proxy,config}/*admin*`, `tests/e2e/admin-{auth,roles,shell,hosts}.spec.ts`, helpers `tests/helpers/{mock-admin,admin-e2e}.ts`.

## A2 batch 1 (2026-12-18, D-258)
- `src/mocks/catalog/{load-catalog,save-catalog,catalog-schemas}.ts` — seed + overlay catalogue in the mock store; serialized writes; Zod checks on every read.
- `src/mocks/helpers/sku-id.ts` — SKU id and per-product stock key. Helpers `find-category`, `category-products`, `category-tile`, `collection-sets`, `to-product-card`, `to-product-detail`, `stock` now take the loaded catalogue.
- `src/constants/catalog/product-status.ts` (statuses, store keys), `src/types/catalog/product-status.ts`, `src/types/cache/catalog-tags.ts`.
- `src/lib/cache/{catalog-tags,refresh-tags}.ts` — tag lists per admin change; refresh by tag.
- Tests: `tests/unit/mocks/catalog-overlay-{shop,store}.test.ts`, `tests/unit/cache/catalog-tags.test.ts`, helper `tests/helpers/mock-catalog.ts`.

## A2 batch 2 (2026-12-18, D-259)
- `src/components/shared/admin/data-table/` — DataTable (C), DataTableHead, DataTableBody, SelectBox.
- `src/components/shared/admin/list/` — FilterBar (C), SearchFilter (C), BulkActionBar, ListSummary, StatusBadge.
- `src/components/shared/confirm-dialog/ConfirmDialog.tsx` (C); `src/components/ui/money-input/MoneyInput.tsx` (C); `src/components/shared/form/MoneyField.tsx` (C).
- Hooks: `src/hooks/admin/common/use-{list-params,list-search,bulk-selection,permission,data-table}.ts`, `src/hooks/common/use-{confirm-text,money-input}.ts`, `src/hooks/form/use-form-money-field.ts`.
- `src/lib/admin/list/parse-sort.ts` (sort param, page range), `src/lib/money/taka-input.ts` (whole Taka ⇄ poisha).
- `src/constants/admin/list.ts`; types `src/types/components/shared/{admin-list,admin-filters,confirm-dialog}.ts`, `src/types/components/ui/money-input.ts`, `src/types/hooks/admin-list.ts`.
- Tests: `tests/unit/admin/{list-helpers,list-hooks,use-permission}.test.ts(x)`, `tests/unit/ui/{data-table,admin-list-blocks,money-input}.test.tsx`.

## A2 batch 3 — products list (D-260)
- Page: `src/app/admin/(console)/products/page.tsx`; `src/components/pages/admin-products/` — ProductsView, ProductsPager, header/{ProductsActions, DensityToggle (C)}, filters/ProductFilters, table/{ProductsTable (C), product-columns, ProductThumb, ProductNameCell}, dialogs/ProductBulkDialogs.
- BFF: (route file gone, D-297) → `src/lib/api-handlers/admin/{staff-products,staff-product-bulk}.ts`.
- Lib: `src/lib/admin/products/{parse-product-params,products-href,display-rows,products-csv,csv-safe}.ts`.
- Mocks: `src/mocks/admin/products/{rows,list,bulk,bulk-change,options}.ts` (registered in `routes-admin.ts`).
- Service `src/services/admin/products.ts`; hooks `src/hooks/admin/products/use-{products-table,product-bulk,table-density}.ts`.
- Constants `src/constants/admin/products.ts`, rate limit `adminCatalogWrite`; validations `src/validations/api/admin/{product-schemas,product-bulk-schemas}.ts`; types `src/types/api/admin/products.ts`, `src/types/components/pages/admin-products.ts`, `src/types/hooks/admin-products.ts`, `src/types/mocks/catalog-content.ts` (split from catalog.ts).
- Tests: `tests/unit/mocks/mock-admin-products{,-bulk}.test.ts`, `tests/unit/admin/products-list-helpers.test.ts`, `tests/e2e/admin-products.spec.ts`, helper `tests/helpers/mock-admin-products.ts`.
- D-261: `tests/helpers/e2e-servers.ts` (Playwright servers, incl. the isolated admin-data server), `tests/e2e/admin-products-bulk.spec.ts`; icon `tag` in `src/constants/ui/icon-shapes.ts`.

## A2 batch 4 — product editor (D-262)
- Routes: `src/app/admin/(console)/products/{new,[id]}/page.tsx`; BFF (route file gone, D-297) (GET list, POST create), `[id]/route.ts` (GET, PATCH, DELETE), `[id]/duplicate/route.ts` (POST).
- BFF handlers `src/lib/api-handlers/admin/`: `staff-catalog-write.ts` (origin + staff + 60/min, shared with bulk), `staff-product-editor.ts`, `staff-product-create.ts`, `product-refresh.ts` (shop cache tags incl. former slugs).
- Pages `src/components/pages/admin-product-editor/`: `ProductEditorView`, `EditorHeader`, `editor/{ProductEditor,EditorActions,EditorDialogs}`, `tabs/{BasicsTab,VariantsTab,SeoTab}`, `fields/{ColoursField,SizesField,SkuGrid}`, `index.ts`.
- Shared form: `src/components/shared/form/{SelectField,TextareaField}.tsx`; hooks `src/hooks/form/use-form-{select,textarea}-field.ts`; types `src/types/components/shared/form-fields.ts`.
- Hooks `src/hooks/admin/products/use-{product-editor,product-save,product-actions,editor-tab,editor-choices,colours-field,sizes-field}.ts`; `src/hooks/common/use-unsaved-changes-guard.ts`.
- Lib: `src/lib/admin/products/{editor-values,first-error-tab}.ts`, `src/lib/catalog/sku-id.ts`, `src/lib/proxy/check-catalog-item.ts` (replaces `is-missing-item.ts`; 308 for former slugs).
- Schemas/types: `src/validations/api/admin/product-editor-schemas.ts`, `src/validations/admin/product-form-schema.ts`, `src/types/forms/admin-product.ts`, `src/types/hooks/admin-product-editor.ts`, `src/types/components/pages/admin-product-editor.ts`, `src/types/proxy/catalog-item.ts`.
- Mocks `src/mocks/admin/products/`: `size-set`, `detail`, `apply-editable`, `next-version`, `audit-product`, `editor-{read,create,update,remove}`.
- Tests: `tests/unit/mocks/mock-admin-editor{,-remove}.test.ts`, `tests/unit/admin/product-editor-form.test.ts`, `tests/unit/proxy/check-catalog-item.test.ts`, `tests/e2e/admin-product-editor.spec.ts`; helpers `tests/helpers/{mock-admin-editor,admin-editor-e2e}.ts`.

## L1 — product photos (D-265, D-266)
- Routes: (route file gone, D-297), (route file gone, D-297) (mock photo bytes).
- BFF: `src/lib/api-handlers/admin/{staff-media,staff-media-upload}.ts`, `src/lib/api-handlers/media-file.ts`; `read-json-body.ts` takes a size cap.
- Lib: `src/lib/media/{webp-size,check-photo-file,prepare-photo}.ts`, `src/lib/http/upload-http.ts`; service `src/services/admin/media.ts`.
- Hooks: `src/hooks/admin/products/use-{photo-uploads,photos-field}.ts`.
- Components: `src/components/pages/admin-product-editor/photos/{PhotosTab,ColourPhotos,PhotoDropZone,UploadTile,PhotoTile}.tsx`.
- Constants `src/constants/admin/media.ts`; validations `src/validations/api/admin/{media-schemas,product-photo-schemas}.ts`; types `src/types/api/admin/media.ts`, `src/types/api/image.ts`, `src/types/media/{photo-rules,photo-upload}.ts`, `src/types/mocks/media.ts`, `src/types/hooks/admin-product-photos.ts`, `src/types/components/pages/admin-product-photos.ts`.
- Config: `MEDIA_PUBLIC_ORIGIN`, `MEDIA_UPLOAD_ORIGIN` (`env-fields.ts`); `images(origin)`, `adminHeaders(uploadOrigin)`, `adminContentSecurityPolicy(uploadOrigin)`.
- Mocks: `src/mocks/admin/media/{media-store,upload-handlers,media-handlers}.ts`, `src/mocks/routes-media.ts`, `src/mocks/admin/products/resolve-photos.ts`, `src/mocks/helpers/product-photos.ts`.
- Tests: `tests/helpers/mock-media.ts`, `tests/unit/media/webp-size.test.ts`, `tests/unit/mocks/mock-{media,photo-rules}.test.ts`, `tests/e2e/admin-product-photos.spec.ts`.

## L2 — stock per SKU (D-267)
- Route (route file gone, D-297) → `src/lib/api-handlers/admin/staff-product-stock.ts`; service `updateStock` in `src/services/admin/products.ts`.
- Validations `src/validations/api/admin/product-stock-schemas.ts`; types `StockLine`, `StockUpdate`, `StockResult` (`src/types/api/admin/products.ts`), `src/types/hooks/admin-product-stock.ts`, `src/types/components/pages/admin-product-variants.ts`.
- Lib `src/lib/admin/products/stock-changes.ts`; hook `src/hooks/admin/products/use-stock-save.ts`.
- Components `src/components/pages/admin-product-editor/editor/{VariantsPanel,SaveAlerts}.tsx`, `fields/StockCell.tsx`; `SkuGrid` now edits stock.
- Mocks `src/mocks/admin/products/{editor-stock,new-sku-stock}.ts`; `src/mocks/helpers/stock.ts` (threshold, `stockLines`).
- Tests `tests/unit/mocks/mock-admin-stock{,-roles}.test.ts`, `tests/unit/admin/stock-changes.test.ts`, `tests/e2e/admin-product-stock.spec.ts`.

## L3 — categories minimum (D-268)
- Pages `src/app/admin/(console)/categories/{page,new/page,[...path]/page}.tsx`; components `src/components/pages/admin-categories/{CategoriesView,CategoriesTable,CategoryRowActions}.tsx`, `src/components/pages/admin-category-editor/{CategoryEditorView,CategoryForm,CategoryFields}.tsx`.
- BFF (route file gone, D-297) → `src/lib/api-handlers/admin/{staff-categories,staff-category-call}.ts`; service `src/services/admin/categories.ts`.
- Hooks `src/hooks/admin/categories/use-category-{editor,row}.ts`; lib `src/lib/admin/categories/category-form-values.ts`, `src/lib/catalog/moved-category.ts`.
- Constants `src/constants/admin/categories.ts`; validations `src/validations/api/admin/category-schemas.ts`, `src/validations/admin/category-form-schema.ts`; types `src/types/api/admin/categories.ts`, `src/types/forms/admin-category.ts`, `src/types/hooks/admin-categories.ts`, `src/types/components/pages/admin-categor{ies,y-editor}.ts`, `src/types/admin/category-call.ts`, `src/types/mocks/category.ts`.
- Mocks `src/mocks/admin/categories/{category-info,detail,audit-category,list,read,create,update,remove,move}.ts`, `src/mocks/routes-categories.ts`, `src/mocks/helpers/menu-links.ts`; navigation data files no longer list Clothing links or groups.
- Tests `tests/helpers/mock-admin-categories.ts`, `tests/unit/mocks/mock-admin-categories{,-edit}.test.ts`, `tests/e2e/admin-categories.spec.ts`.

## Plan 19 (2026-12-19, D-269–D-271)
- Proxy: `src/lib/proxy/admin-same-site-reload.ts` (one same-site reload for links from other sites); `admin-proxy.ts`, `admin-gate.ts` on /admin paths; `check-catalog-item.ts` without the 60 s memory.
- Lib: `src/lib/admin/safe-admin-return-to.ts` (returnTo = admin pages only). `src/constants/admin/cookie-names.ts` = `__Secure-` names + Path=/admin; `src/config/admin/cookies.ts` attributes. Removed: `src/config/hosts.ts`, `src/lib/admin/admin-cookie-names.ts`, `src/types/admin/cookies.ts`, `src/app/admin/robots.txt`.
- Pages: `src/app/(shop)/p/[slug]/page.tsx`, `src/app/(shop)/c/[...slug]/page.tsx` read params inside Suspense (fix A).
- Tests: `tests/e2e/admin-{isolation,cookies}.spec.ts` (replace `admin-hosts.spec.ts`), `tests/helpers/server-log.ts` + `tests/stubs/logged-server.mjs` (admin-data server log), `tests/unit/admin/safe-admin-return-to.test.ts`; `tests/unit/proxy/admin-gate.test.ts`, `tests/unit/admin/cookie-names.test.ts` rewritten.

## Plan 20 batch A — admin design (2026-12-21, D-273)
- Styles: `src/styles/tokens-roles.css` (role names with shop values, all apps), `admin.css` (admin only: imports `tokens-admin.css` + `tokens-admin-dark.css`, sign-in glow, page fade-in). `utilities.css` `caps` reads `--caps-case`.
- Theme: `src/constants/admin/theme.ts`, `src/constants/theme/admin-theme-script.ts`, `src/lib/theme/is-theme-choice.ts`, `src/lib/admin/theme/admin-theme.ts`, `src/hooks/admin/theme/use-admin-theme{,-sync}.ts`. Removed: `hooks/admin/shell/use-staff-theme.ts`.
- UI: `src/components/ui/avatar/`, `src/components/ui/segmented/`; `src/components/shared/admin/AdminIcon.tsx` + `src/constants/admin/icon-shapes.ts` (admin-only shapes, not in the shop's bundle); `src/lib/text/initials.ts`.
- Shell: `src/components/layout/admin/{AdminBrand,AdminBreadcrumb,AdminSidebarUser,AdminThemeSwitch}.tsx`; `src/lib/admin/{admin-breadcrumb,is-current-section}.ts`, `src/hooks/admin/shell/use-admin-breadcrumb.ts`; `src/app/admin/(console)/template.tsx` (slide-in per page).
- Sign-in: `src/components/pages/admin-login/cards/StaffAuthCard.tsx`.
- Types: `src/types/components/ui/{avatar,segmented}.ts`, `src/types/components/shared/admin-icon.ts`; `ThemeChoice`, `ThemeScriptProps` in `src/types/theme/theme.ts`.
- Tests: `tests/unit/theme/admin-theme.test.ts`, `tests/unit/admin/shell.test.tsx`, `tests/e2e/admin-{theme,frame}.spec.ts`; `contrast.test.ts` covers both admin themes.

## Plan 20 batch B — overview (2026-12-21, D-274)
- Shared: `src/components/shared/admin/{PageHeader,Panel,MeterBar}.tsx`; `charts/{AreaChart,ChartPlot,ChartLegend,ChartCursor,ChartDots,ChartTooltip}.tsx` (replace `LineChart`).
- Page `src/components/pages/admin-overview/`: `OverviewView` (heading, paints with the shell), `OverviewData` (streamed numbers), `OverviewSkeleton`, `range/OverviewRange`, `sections/OverviewListRow`.
- Lib: `src/lib/admin/charts/{chart-model,format-axis-money}.ts`, `src/lib/admin/audit-line.ts`, `src/lib/date/format-time-ago.ts`. Hook `src/hooks/admin/overview/use-chart-cursor.ts`.
- Styles: `src/styles/admin-stat-card.css`; `chart-fade` in `admin.css`; `--color-info`, `--color-violet` in both admin token files. KPI icons in `src/constants/admin/icon-shapes.ts`.
- Types: `src/types/components/shared/admin-{panel,chart}.ts`.
- Preview: `src/components/pages/dev-ui/demos/FeedbackDemo.tsx` (Toast, LoginPrompt).
- Tests: `tests/unit/admin/{chart-model,audit-line}.test.ts`, `tests/unit/date/format-time-ago.test.ts`, `tests/e2e/admin-overview.spec.ts`; `tests/helpers/e2e-servers.ts` gives every server its own store.

## Plan 20 batch C — products (2026-12-21, D-275)
- List `src/components/pages/admin-products/`: `ProductsView` (heading, paints with the shell), `ProductsData` (streamed counts, filters, rows), `summary/ProductsSummary` (`ProductsSkeleton` became `shared/admin/list/ListSkeleton` in L10), `header/ProductsActions` (replaces `ProductsHeader`), `dialogs/LazyBulkDialogs` (C; loads `ProductBulkDialogs` on the first tick).
- Editor `src/components/pages/admin-product-editor/`: `EditorSkeleton` (its `ProductHistory` became `shared/admin/ItemHistory` in L10), `photos/PhotoDropZone` (replaces `AddPhotosButton`; click or drop).
- Shared: `src/components/shared/admin/StatTile.tsx`, `src/components/shared/admin/list/ListEmpty.tsx`. `shared/admin/index.ts` is for Server Components only.
- Mock: `src/mocks/admin/products/summary.ts`.
- Tests: `tests/unit/admin/kpi-mood.test.tsx`, `tests/unit/mocks/mock-admin-products-summary.test.ts`, `tests/e2e/admin-products-{design,tick}.spec.ts`.

## Time limits for test runs (2026-12-21, D-276)
- `scripts/timeouts/{run-with-timeout,kill-tree,wait-for-http}.mjs` — stop a command and all it started after a limit; bounded wait for a server.
- `scripts/lighthouse-admin.mjs` + `scripts/lighthouse/{run-lighthouse,staff-cookie}.mjs` — signed-in Lighthouse for the admin (reports in `.lighthouseci/admin/`).
- Test: `tests/unit/scripts/run-with-timeout.test.ts`.

## Plan 20 batch D — row menu, categories (2026-12-21, D-277)
- Product rows: `src/components/pages/admin-products/actions/{RowActions,RowActionsMenu,LazyRowDialogs,RowDialogs}.tsx`; hook `src/hooks/admin/products/use-product-row-actions.ts`; lib `src/lib/admin/products/{row-menu-items,bulk-actions}.ts`; mock rules `src/mocks/admin/products/facts.ts` (stock word, deletable).
- Menu: `src/components/ui/dropdown/MenuPopover.tsx`, hooks `src/hooks/common/use-{menu-keys,row-menu}.ts`, types `src/types/hooks/menu.ts`.
- Shared: `src/components/shared/admin/{SaveBar,EditorTitle}.tsx`, `data-table/TableFrame.tsx`, `list/MenuBadge.tsx`.
- Categories list `src/components/pages/admin-categories/`: `CategoriesView` (heading), `CategoriesData` (streamed), `NewCategoryButton`, `CategoriesTable`, `CategoryTableRow`, `CategoryRowActions` (C), `LazyDeleteDialog` (C), `DeleteCategoryDialog`.
- Category editor `src/components/pages/admin-category-editor/`: `CategoryEditorView`, `CategoryEditorSkeleton`, `CategoryForm` (C), `CategoryFields`.
- Tests: `tests/unit/admin/row-menu-items.test.ts`, `tests/e2e/admin-products-row-actions.spec.ts`.
- Products notice (D-301): `src/components/pages/admin-products/table/ProductsNotice.tsx`, hook `src/hooks/admin/products/use-products-notice.ts`; tests `tests/e2e/admin-renewal.spec.ts`, `tests/unit/config/env-own-server.test.ts`.
- Quick press on "Add to bag" (D-302): `src/lib/catalog/chosen-sku.ts`; test `tests/e2e/bag-quick-press.spec.ts`.
- Status pages behind nginx (D-303): `src/lib/proxy/own-page-url.ts`; test `tests/unit/proxy/own-page-url.test.ts`; guide `docs/DEPLOY-VPS.md`.
- Rate limits in memory (D-305): `src/lib/rate-limit/{memory-limiter,window-ms}.ts`, `src/constants/security/rate-limit-memory.ts`; startup warning `src/instrumentation.ts` → `src/lib/server-start/{warn-if-many-processes,other-processes}.ts`; tests `tests/unit/security/memory-limiter.test.ts`, `tests/unit/server-start/other-processes.test.ts`.

## L4 page SEO (2026-12-22, D-278)
- Admin pages `src/app/admin/(console)/seo/{page,pages/[page]/page}.tsx`; BFF (route file gone, D-297), `src/lib/api-handlers/admin/staff-page-seo.ts`.
- Components `src/components/pages/admin-seo/{SeoView,SitemapStatus,SeoPagesData,SeoPagesTable}.tsx`, `src/components/pages/admin-seo-editor/{PageSeoEditorView,PageSeoForm (C)}.tsx`; shared `src/components/shared/admin/seo/{GooglePreview,SeoFields (C)}.tsx` (also in the category editor).
- Hooks `src/hooks/admin/seo/use-{seo-fields,page-seo-editor}.ts`; service `src/services/admin/page-seo.ts`; shop read `src/services/content/get-page-seo-cached.ts`.
- Lib `src/lib/seo/page-seo/{page-seo,page-seo-defaults}.ts`, `src/lib/seo/display-url.ts`, `src/lib/admin/seo/{sitemap-status,page-seo-href}.ts`.
- Constants `src/constants/seo/page-seo.ts`; validations `src/validations/api/admin/page-seo-schemas.ts`, `src/validations/admin/page-seo-form-schema.ts`; types `src/types/api/admin/page-seo.ts`, `src/types/forms/admin-page-seo.ts`, `src/types/hooks/admin-seo.ts`, `src/types/components/{shared/admin-seo,pages/admin-seo}.ts`; `ContentPageSlug` in `src/types/api/content.ts`.
- Mocks `src/mocks/admin/seo/{page-seo-store,page-seo-handlers}.ts`, `src/mocks/routes-seo.ts`.
- Tests `tests/unit/mocks/mock-admin-page-seo.test.ts`, `tests/unit/admin/seo-fields.test.tsx`, `tests/e2e/admin-seo.spec.ts`.

## L5 cart A (2026-12-22, D-280)
- (route file gone, D-297) — BFF cart handlers; `src/lib/api-handlers/cart/{cart-write,cart-reads}.ts` — origin check, Zod, rate limits, session header, cookies.
- `src/lib/cart/{cart-cookies,empty-cart,colour-sizes}.ts`; `src/config/cart/cookies.ts`; `src/constants/cart/cart.ts` — limits, cookie names.
- `src/validations/api/cart/cart-schemas.ts`; `src/types/api/cart.ts`; `src/types/store/cart.ts`; `src/types/hooks/cart.ts`; `src/types/components/features/cart.ts`.
- `src/mocks/handlers/cart/{cart-store,find-sku,build-cart,cart-handlers}.ts`, `src/mocks/routes-cart.ts` — mock cart (prices and stock from the catalogue).
- `src/store/cart/{create-cart-store,cart-selectors}.ts`, `src/store/provider/{CartStoreProvider.tsx,cart-store-context.ts}`, `src/hooks/store/use-cart-store.ts`, `src/hooks/cart/*` (7 hooks).
- `src/services/cart/cart.ts`, `src/services/catalog/get-availability.ts` — browser calls.
- `src/components/features/cart/` — AddToBagButton, CartBagButton, CartArea (server text), CartLayer, CartDrawerView, CartLine, CartLineView, CartEmpty, CartSummary, QuickAddLayer, QuickAddSheetView, QuickAddTrigger.
- `src/messages/en/cart.json`; `catalog.json` gets `quickAdd`.
- Tests: `tests/unit/mocks/mock-cart.test.ts`, `tests/unit/cart/cart-store.test.ts`, `tests/helpers/mock-cart.ts`, `tests/e2e/cart.spec.ts`, `tests/e2e/cart-quick-add.spec.ts`.

## L6 bag page (2026-12-22, D-283)
- `src/app/(shop)/cart/page.tsx`, `src/components/pages/cart/` (`CartView`, `sections/{BagContent,BagLoadFailed}`), `src/types/components/pages/cart.ts`.
- (route file gone, D-297); `src/lib/api-handlers/cart/cart-headers.ts` — bag id + customer token for every bag and checkout call.
- `src/lib/cart/{merge-cart-at-login,is-checkout-blocked}.ts`, `src/lib/text/count-text.ts`; `src/hooks/cart/{use-load-cart,use-cart-page,use-cart-owner-change}.ts`.
- `src/components/features/cart/` adds CartLineNotes, CartLineList, CheckoutButton. `CartArea` (server) is imported by its own path, never through the index.
- `src/mocks/handlers/cart/{cart-owner,cart-line,cart-items}.ts`; `src/types/mocks/cart.ts`.

## L7–L8 checkout and orders (2026-12-22, D-283)
- Routes: `src/app/(shop)/checkout/{layout.tsx,[step]/page.tsx}`, `src/app/(shop)/order/[orderId]/success/page.tsx`; (route file gone, D-297).
- `src/lib/api-handlers/checkout/` — `open-gate` (origin, bot, ownership, limits), `start-checkout`, `checkout-step`, `phone-code-send`, `place-order`, `checkout-status`. `src/lib/checkout/phone-code-on.ts`: do we expect a phone code (text and mock only, D-300); tests `tests/unit/mocks/order-without-code.test.ts`, `tests/e2e/order-without-code.spec.ts`.
- `src/components/pages/checkout/` — `CheckoutView`; `sections/{CheckoutSteps,CheckoutBody,CheckoutSummary,HoldTimer,ProblemNote}`; `address/{AddressScreen,AddressForm,ContactFields,RegionFields}`; `payment/{PaymentScreen,PaymentForm,MethodForm}`; `review/{ReviewScreen,ReviewBlock,ReviewActions}`.
- `src/components/pages/order-success/` — `OrderSuccessView`, `sections/{OrderSuccessBody,OrderPlaced,OrderNotHere}`. `src/components/features/orders/` — OrderLines, OrderTotals, AddressBlock, DeliveryTime.
- `src/components/shared/terms-notice/` (moved out of the login page), `src/components/shared/form/RadioGroupField.tsx`.
- Services: `src/services/checkout/checkout.ts` (browser), `get-own.ts`, `require-checkout.ts` (server), `src/services/orders/get-order.ts`.
- Store: `src/store/checkout/*`, `src/store/provider/{CheckoutStoreProvider.tsx,checkout-store-context.ts}`, `src/hooks/store/use-checkout-store.ts`; hooks `src/hooks/checkout/*`.
- Rules: `src/config/business/{delivery,orders}.ts`, `src/lib/pricing/{compute-subtotal,compute-breakdown,delivery-fee,delivery-zone-of}.ts`, `src/lib/orders/order-transitions.ts`, `src/lib/geo/{find-district,region-options}.ts`, `src/lib/checkout/{address-values,checkout-href,checkout-problem,is-checkout-step,schema-loaders}.ts`, `src/lib/date/format-minutes.ts`.
- Data: `src/constants/geo/{divisions,districts}.ts` (8 / 64), `src/constants/checkout/checkout.ts`, `src/constants/orders/order-status.ts`.
- Schemas: `src/validations/api/checkout/{address-schema,checkout-schemas}.ts`, `src/validations/api/orders/order-schemas.ts`, `src/validations/checkout/address-form-schema.ts`. Texts: `src/messages/en/{checkout,orders}.json`.
- Types: `src/types/{api/checkout,api/orders,orders/status,pricing/pricing,store/checkout,forms/checkout,hooks/checkout,mocks/checkout,api-handlers/checkout,components/pages/checkout,components/pages/order-success,components/features/orders,components/shared/terms-notice}.ts`.
- Mocks: `src/mocks/handlers/checkout/*` (holds, session, steps, phone code, place order), `src/mocks/handlers/orders/*`, `src/mocks/routes-checkout.ts`, `src/mocks/helpers/create-queue.ts`.
- Tests: unit `mocks/{mock-cart-merge,mock-cart-changes,mock-checkout,mock-checkout-holds,mock-orders}`, `checkout/*`, `geo/*`, `orders/*`, `pricing/compute-breakdown`, `security/checkout-handlers`; e2e `cart-page`, `checkout`, `checkout-connection`; helpers `mock-checkout.ts`, `checkout-e2e.ts`, `checkout-store-wrapper.tsx`.

## L9 customer order pages (2026-12-22, D-284)
- Routes: `src/app/(shop)/{track,account/orders,account/orders/[orderId]}/page.tsx`, (route file gone, D-297).
- `src/lib/api-handlers/orders/{order-track,order-claim}.ts` — BFF; `src/services/orders/{claim-orders,track-order,get-my-orders}.ts`; `src/lib/http/settle-soon.ts` — waits 4 s at most; `src/lib/orders/{claim-orders-at-login,schema-loaders}.ts`.
- `src/components/features/orders/` adds OrderTimeline, CourierInfo, PaymentLine, OrderHelp, OrderStatusBadge, OrderDetails, OrderNotHere; `src/components/pages/{track,account-orders,account-order}/`; `order-success/forms/OrderSignIn`.
- `src/hooks/orders/{use-order-sign-in,use-track-order}.ts`; `src/constants/orders/courier-names.ts`; `src/validations/api/orders/{tracking-schemas,page-query-schema}.ts`, `src/validations/orders/track-form-schema.ts`.
- `siteConfig.supportPhone` (`src/config/site/site.ts`, null until the owner gives it): the help line shows only when it is set.
- Mocks: `src/mocks/handlers/orders/{order-store,my-orders,track-order,get-order,create-order}.ts`, `src/mocks/routes-orders.ts`.

## L10–L11 admin orders (2026-12-22, D-285)
- Routes: `src/app/admin/(console)/orders/{page,[id]/page}.tsx`, `src/app/admin/(print)/orders/[id]/{invoice,packing-slip}/page.tsx`, (route file gone, D-297).
- `src/components/pages/admin-orders/` — OrdersView, OrdersData, `summary/OrdersSummary`, `filters/OrderFilters`, `table/{OrdersTable,order-columns}`.
- `src/components/pages/admin-order/` — OrderView, `sections/{OrderHeader,OrderItems,OrderProgress}`, `actions/{OrderActions,LazyOrderDialogs,OrderDialogs,ShipDialog,CancelDialog}`, `contact/{OrderCustomer,OrderContact}`, `notes/{OrderNotes,NoteForm}`.
- `src/components/pages/admin-order-print/` — OrderPrintView, PrintData, PrintButton, `sections/{PrintSheet,PrintLines,PrintTotals}`; `src/styles/admin-print.css`.
- `src/components/pages/admin-overview/sections/{OrdersOverview,RecentOrders}`; `src/components/layout/admin/{OrdersToConfirm,OrdersToConfirmCount}` (sidebar count).
- Rules and helpers: `src/lib/orders/{order-transitions,move-permission}.ts`, `src/lib/admin/orders/{orders-href,display-order-rows,order-problem}.ts`, `src/lib/admin/list/{parse-list-params,list-search}.ts`, `src/lib/date/dhaka-day.ts`, `src/constants/admin/orders.ts`.
- BFF and services: `src/lib/api-handlers/admin/{staff-order-write,staff-orders}.ts`, `src/services/admin/{orders,order-counts}.ts`.
- Schemas and types: `src/validations/api/admin/{order-schemas,order-change-schemas}.ts`, `src/validations/admin/order-form-schemas.ts`, `src/types/{api/admin/orders,admin/order-call,forms/admin-order,hooks/admin-orders,components/pages/admin-orders,components/pages/admin-order,components/pages/admin-order-print,components/shared/admin-badges}.ts`.
- Mocks: `src/mocks/admin/orders/*` (60 days of stable demo orders, reads, steps, contact, notes, settle), `src/mocks/admin/overview/{handler,order-stats,low-stock}.ts` (replace `day-stats`, `product-lists`), `src/mocks/data/orders/demo-customers.ts`, `src/mocks/routes-admin-orders.ts`.
- Moved to shared: `features/address/{AddressFields,ContactFields,RegionFields}` (from checkout), `shared/admin/{StatLinks,ItemHistory}`, `shared/admin/list/{ListSkeleton,ListPager,FilterControl,LazyDatePicker,DeliveryBadge,MoneyBadge}`.
- Tests: unit `mocks/{mock-admin-orders,mock-admin-orders-read,mock-orders-customer}`; e2e `orders`, `admin-orders`, `admin-order-steps`, `admin-order-cancel`; helpers `orders-e2e.ts`, `admin-orders-e2e.ts`, `mock-admin-orders.ts`.

## L12 hardening (2026-12-22, D-287)
- Switches: `src/config/features.ts`, `src/types/config/features.ts`; env fields `ORDERS_OPEN`, `SEARCH_INDEXING` in `src/config/env-fields.ts`; `src/lib/api-handlers/checkout/orders-paused.ts`; `notIndexed` in `src/config/next/security-headers.ts`.
- Statistics: `src/config/analytics.ts` (GA id), `src/constants/analytics/consent.ts`, `src/types/analytics/{consent,events,window.d}.ts`, `src/lib/analytics/*` (cookie, clean address, event contents), `src/services/analytics/{gtag,start-analytics,track-event,save-consent}.ts`.
- Consent: `src/store/consent/*`, `src/hooks/analytics/*`, `src/hooks/store/use-consent-store.ts`, `src/validations/consent/consent-form-schema.ts`, `src/types/{store,forms}/consent.ts`, `src/types/hooks/analytics.ts`, `src/messages/en/consent.json`.
- Components: `src/components/shared/consent-banner/`, `src/components/features/analytics/`.
- Mock store: `src/mocks/store/retry-busy.ts` (file busy on Windows).
- CI: `.github/workflows/ci.yml`, `.github/dependabot.yml`, `scripts/ci/check-install-scripts.mjs`, `scripts/lighthouse/h2-front.mjs` (https front shared by Lighthouse and the Safari test), `tests/stubs/https-front.mjs`.
- Tests: `tests/e2e/{browsers-shop,browsers-account,browsers-admin,analytics,form-before-scripts}.spec.ts`, `tests/helpers/{browsers-e2e,e2e-consent,e2e-https,live}.ts`, `tests/unit/analytics/*`, `tests/unit/security/{orders-paused,upstash-outage}.test.ts`, `tests/unit/data/backend-headers.test.ts`, `tests/unit/mocks/mock-order-access.test.ts`, `tests/unit/params/listing-sizes.test.ts`, `tests/unit/config/shop-switches.test.ts`, `tests/unit/mocks/retry-busy.test.ts`, `tests/unit/scripts/install-scripts.test.ts`.
- Removed (unused, found by `knip`): `hooks/i18n/use-search-query.ts`, `services/content/get-server-time.ts`, `types/geo/geo.ts`.
- Code just sent (D-289): `src/store/auth/{code-sent-store,code-sent-outside}.ts`, `src/lib/auth/code-sent-key.ts`, `src/constants/auth/code-sent.ts`, `src/types/store/code-sent.ts`, `src/validations/store/code-sent-schema.ts`; tests `tests/unit/auth/otp-step.test.ts`, `tests/e2e/code-just-sent.spec.ts`.
- Customer sign-in closed (D-293): `src/lib/auth/customer-sign-in-open.ts` (setting `CUSTOMER_SIGN_IN`), `src/components/pages/login/sections/ComingSoon.tsx`; tests `tests/unit/security/customer-sign-in-closed.test.ts`, `tests/e2e/sign-in-closed.spec.ts` (next dev, @dev-only).
- `docs/BACKEND-SECRET-KEY.md` — explains the two shared secrets to the backend developer, with our open questions (D-295).

## Server Functions instead of /api (D-297)
- `src/lib/server-functions/{call-shop,call-staff}.ts` — the two `"use server"` functions the browser calls; `run-server-call` (shape check → table → handler → cookies → answer), `build-request`, `find-route`, `apply-cookies`, `is-server-function-call` (used by `proxy.ts` and `adminProxy`).
- `src/lib/server-functions/routes/` — tables: `shop-routes`, `cart-routes`, `checkout-routes`, `staff-routes`, `staff-catalog-routes`, `staff-product-routes`.
- `src/lib/http/{server-function-adapter,abortable}.ts`, `src/lib/http/refresh/shop-refresh-http.ts`, `src/lib/admin/http/staff-refresh-http.ts` — the browser side.
- `src/constants/security/bot-pages.ts` (pages with the Deep check, calls with the Basic one), `src/lib/security/{with-bot-check,bot-level}.ts` (D-298); `src/validations/server-functions/server-call-schema.ts`; `src/types/server-functions/server-call.ts`; `src/lib/api-handlers/cart/cart-line-write.ts`.
- `src/lib/proxy/answer-address.ts` + `src/types/proxy/address.ts` — addresses that are not pages, answered by `proxy.ts`: session renewal (shop, staff), Google/Facebook, CSV download, `/media/<id>` (D-298).
- No `route.ts` in `src/app` (D-299). `src/lib/cache/remember.ts` + `src/types/cache/memory.ts` + `src/constants/cache/lifetimes.ts` — public data in memory for `proxy.ts`, and how long content is kept; `src/services/content/get-content-page.ts`; tests `tests/unit/cache/remember.test.ts`, `tests/unit/security/origin-and-keys.test.ts` (was `signature-origin`), helper `tests/helpers/moved-address-e2e.ts`.
- Tests: `tests/unit/server-functions/`, `tests/unit/cart/cart-cookies.test.ts`, `tests/unit/security/with-bot-check.test.ts`, `tests/unit/proxy/{answer-address,admin-proxy}.test.ts`, `tests/e2e/server-calls.spec.ts` (was `api-proxy`), helpers `tests/helpers/{server-call,server-calls-e2e}.ts`.

## Staff sign-in without the code (2026-12-22, D-308)
- `src/lib/admin/finish-staff-sign-in.ts` — the second sign-in call, used by `staff-login.ts` (no code needed) and `staff-verify.ts` (with the code). Test: `tests/unit/security/staff-login-handler.test.ts`.

## Plan 24 batch A (2026-12-24, D-310)
- Docs: `docs/plan/24-admin-complete.md`, `docs/BACKEND-ADMIN.md` (new admin calls, for the backend developer).
- Menu: `src/lib/admin/nav-sections.ts` (items → groups), `src/components/layout/admin/AdminNavLink.tsx`.
- Dates: `src/lib/date/{staff-time,format-full-time}.ts`, `src/types/admin/staff-time.ts`, `src/components/shared/admin/ShortTime.tsx`.
- Save bar: `src/components/shared/admin/SaveBar.tsx`; product editor `editor/EditorFooter.tsx`. Gone: `StickyActions.tsx`, `tabs/SeoTab.tsx`.
- Overview: `sections/attention/{NeedsAttention,AttentionCard}.tsx`, `src/services/admin/product-summary.ts`.
- SEO list: `src/components/pages/admin-seo/SeoFilters.tsx`, `src/lib/admin/seo/seo-list-rows.ts`, `src/validations/admin/seo-list-query-schema.ts`, `src/types/admin/seo-list.ts`.
- Categories: `src/components/pages/admin-categories/CategoryGroup.tsx` (C), `src/lib/admin/categories/category-tabs.ts`.
- Style: `src/styles/admin-taka.css` (the ৳ sign as tall as the digits, admin only).
- Tests: `tests/unit/date/staff-time.test.ts`, `tests/unit/admin/{seo-list-rows,nav-and-category-groups}.test.ts`, `tests/unit/admin/save-bar.test.tsx`.

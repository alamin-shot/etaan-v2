# Gaps and proposed changes — RESOLVED 2026-12-03 (D-135–D-144)

The audit found these differences between their site and our approved plan. Nothing in the plan has been changed.

| Id | Their behaviour | Our approved plan | Proposal | Touches |
|---|---|---|---|---|
| G-01 | Audience-first IA: Men / Women / Juniors tabs; home has 3 variants via `?category=` | single home; top categories in the tree (D-070) | **A:** home stays one static page; audience landing = existing top category route `/c/men` with rich content blocks (hero, tiles, rails); header tabs link there. **B:** new static routes `/[locale]/men` etc. **C:** home `?audience=` read in a client leaf (§13.3) | routes, content contract |
| G-02 | Mega-menu "shop by collection" image tiles per audience | menu from category tree only | add `GET /content/navigation` (menus, tiles, sale group), cached | API contract, mocks |
| G-03 | Home "Categories in focus": tabs + product rail | `sections[]` (shape open) | define section types `heroBanner`, `tileGrid`, `tabbedRail`, `productRail`, `promoBanner` | API contract |
| G-04 | Quick add on every product card (size + add) | `ProductCard` + `ProductCardActions` (wishlist) | add `ProductCardQuickAdd` (client leaf) + `useQuickAdd` | UI catalogue, HOOKS |
| G-05 | Announcement marquee bar | none | `shared/announcement-bar` (CSS marquee, reduced-motion safe); text from `/content/navigation` | UI catalogue, contract |
| G-06 | Footer newsletter sign-up | none | `POST /newsletter/subscribe` (RL, BotID Basic, double opt-in by backend) | contract, Part 6 limits |
| G-07 | Instagram community block (third-party) | none | out of scope (CSP + performance); or a static "follow us" link only | — |
| G-08 | BNPL "pay in 3" (Pakistan provider) | not planned | out of scope for v1 unless a BD BNPL provider is chosen | payments |
| G-09 | Sub-category chips on listing | sub-categories exist | add `shared/category-chips` (links, crawlable) | UI catalogue |
| G-10 | Facets: product type, colour, size, season, price, gender, fit + **counts**; sort adds best selling, A–Z; card shows fit label; PDP model info and season | facets: size, colour, price, inStock; 4 sorts | add `fit`, `productType` facets, `count` per facet value, sorts `best_selling`, `name_asc`; `ProductCard.fitLabel`; `ProductDetail.modelInfo`, `season` (season facet: ask) | API contract, params map, mocks |
| G-11 | Load-more / infinite list | numbered crawlable `Pagination` (D-043) | hybrid: "Load more" button (client leaf) **plus** crawlable `?page=n` links kept in the HTML; URL updates so back/forward restore | D-043 UX, `useProductListing` |
| G-12 | robots disallows sort/filter URLs | canonical only (D-043) | also `Disallow` sort/filter params in `robots.ts` | SEO plan |
| G-13 | PDP info (size guide, details, delivery) open as **modals** | `Accordion` | keep accordions on mobile, modal for size guide on all sizes (recommended), or modals for all three | UI choice |
| G-14 | Store pickup availability + store locator | not planned | out of scope (no physical stores decided) | — |
| G-15 | Search opens a modal with predictive results | inline `SearchBar` + suggest | search modal on mobile, inline field on desktop; "popular" block in empty state | UI choice |
| G-16 | Cart: small "item added" popover **and** a drawer with recommendations | drawer only | open the drawer on add (no extra popover); add a recommendations rail inside it from `GET /cart/recommendations` | contract, `useCart` |
| G-17 | Register: first + last name, terms/privacy consent | single `name`, no consent field | `firstName` + `lastName`; `acceptedTerms: true` required + `acceptedTermsAt` stored | auth contract, schema |
| G-18 | Policy page anchor sections; 404 shows product suggestions | content blocks; ErrorView | stable `anchorId` on content blocks; 404 shows a cached "popular products" rail | contract, not-found |
| G-19 | — | PSI audit required by this task | re-run PSI tomorrow, or give me a PSI API key (server env only) | process |

## Questions (max 8)
1. **G-01 audience IA:** A (recommended), B or C?
2. **G-11 listing paging:** hybrid load-more + crawlable pages (recommended), or keep numbered pagination only?
3. **G-10 catalog contract:** approve adding `fit` + `productType` facets, facet counts, sorts `best_selling` and `name_asc`, `fitLabel`, `modelInfo`? Include a `season` facet?
4. **G-04 + G-16 cart behaviour:** approve quick add on cards, the drawer opening on add (no popover), and a recommendations rail in the drawer (new endpoint)?
5. **G-02 + G-03 + G-05 + G-06 content:** approve `/content/navigation`, the typed home section types, the announcement bar, and the newsletter endpoint?
6. **G-13 + G-15 UI:** size guide as a modal and other info as accordions? Search as a modal on mobile and inline on desktop?
7. **G-17 register:** first and last name plus required terms acceptance?
8. **Out of scope confirmations:** Instagram block (G-07), BNPL (G-08), store pickup and locator (G-14) all out for v1? robots `Disallow` for filter/sort (G-12) and 404 suggestions plus anchors (G-18) in? PSI: wait a day or use a key (G-19)?

## Resolutions
| Id | Decision |
|---|---|
| G-01 | A: landing = `/c/<audience>` (D-135) |
| G-02/03/05/06 | approved (D-139); announcement height reserved |
| G-04/G-16 | approved: one shared lazy picker; drawer opens on add; recs after open (D-138) |
| G-07/G-08/G-14 | out of scope v1 (D-142) |
| G-09 | CategoryChips added (D-137 catalogue) |
| G-10 | all fields + season facet (D-137) |
| G-11 | load more + crawlable `?page=` (D-136) |
| G-12 | robots blocks filter/sort, never `?page=` (D-142) |
| G-13/G-15 | approved + indexable `/size-guide` (D-140) |
| G-17 | first/last name + terms checkbox (D-141) |
| G-18 | anchors + 404 rail (D-142) |
| G-19 | `PAGESPEED_API_KEY`; re-run when set (D-143) |

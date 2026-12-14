# PLAN — PART 2d: SHARED UI CATALOGUE (§1A, D-008)

Custom-built, accessible, token-based; no UI kits (D-008). Prop types in `src/types/components/`. Each is a folder
with `index.ts`. Interactive ones get state through props + `src/hooks/common` (stateless, §10A). This list becomes the
first `src/components/README.md` at milestone 1.

Shared prop conventions: `size: sm|md|lg`, `variant`, `disabled`, `className` (merged with clsx + tailwind-merge if approved, Part 1).

## `ui/` primitives

| Component | Variants | Key props | Notes |
|---|---|---|---|
| Button | `primary`, `secondary`, `outline`, `ghost`, `link`, `danger` | `size, loading, iconLeft/Right, asLink(href), fullWidth, type` | loading = spinner from Loader `inline` (§6) |
| IconButton | same as Button | `label` (required, a11y), `icon` | |
| Input | `default`, `error` | `label, hint, error, prefix, suffix, type` | used by TextField |
| Textarea | `default`, `error` | `rows, maxLength, counter` | |
| Select | `default`, `error` | `options, value, onChange, placeholder` | custom listbox, keyboard |
| Checkbox · Radio · RadioGroup · Switch | `default` | `checked, onChange, label, description` | |
| Badge | `neutral`, `sale`, `new`, `low-stock`, `out-of-stock`, `success`, `warning` | `children` | |
| Card | `plain`, `outlined`, `elevated` | `as, padding` | base for ProductCard |
| PriceTag | `default`, `sale`, `large` | `price, compareAtPrice?, locale` | formats poisha via `lib/money` (D-029) |
| Icon | — | `name, size, label?` | SVG components |
| Modal | `center`, `fullscreen-mobile` | `open, onClose, title, children, footer` | focus trap, Esc, aria-modal |
| Drawer | `auto`, `left`, `right`, `bottom`, `nav` (D-206, D-209) | same as Modal + `side`, `closePosition` | cart drawer, site menu (`nav`), filter sheet |
| Tabs | `underline`, `pills` | `items, value, onChange` | URL-driven where view state (§13.1) |
| Accordion | `single`, `multiple` | `items, openIds, onToggle` | FAQ, product details |
| Tooltip | `default` | `content, side` | hover/focus; visual micro-state allowed (§10.5) |
| Dropdown | `menu` | `trigger, items, onSelect` | account menu |
| Calendar | `single` | `value, onChange, min, max, locale` | Bangla/English via `Intl` |
| DatePicker | `default` | Input + Calendar in Popover | no third-party UI (§1A.4b) |
| Popover | — | `anchor, open, onClose` | used by DatePicker, Dropdown |
| Slider | `single`, `range` | `min, max, step, value, onChange, formatValue` | price filter |
| Carousel | `gallery`, `rail` | `items, index, onIndexChange, loop` | gallery + product rails; swipe + keyboard |
| Pagination | `numbers`, `simple` | `page, totalPages, hrefFor(page)` | real links (crawlable) |
| Rating | `display`, `input` | `value, max, onChange?` | display only until reviews exist (D-040) |
| QuantityStepper | `default`, `compact` | `value, min, max, onChange, disabled` | max = stock |
| Swatch | `colour`, `size` | `selected, disabled (OOS), label` | D-033 OOS shown disabled |
| Skeleton | `text`, `rect`, `circle` | `width, height` | base for shared skeletons |
| VisuallyHidden | — | `children` | a11y |

## `shared/` composed pieces

| Component | Variants | Key props |
|---|---|---|
| loader/Loader | `fullscreen`, `section`, `inline` (§6, the ONLY loader) | `label?` (sr-only) |
| skeleton/* | `ProductCardSkeleton`, `ProductGridSkeleton`, `ProductDetailSkeleton`, `CartSkeleton`, `ListSkeleton` | `count` |
| toast/ToastRegion + Toast | `info`, `success`, `error` | from `ui` store |
| form/Form | — | RHF `form`, `onSubmit` |
| form/fields | `TextField`, `PasswordField`, `PhoneField` (BD format), `OtpField`, `SelectField`, `TextareaField`, `CheckboxField`, `RadioGroupField`, `DateField`, `AddressFields` | `name, label, hint` (RHF-bound) |
| empty-state/EmptyState | `cart`, `wishlist`, `search`, `orders`, `generic` | `title, description, action` |
| error-view/ErrorView | `page`, `section` | `title, retry?` (used by error.tsx, §4.6) |
| section-header/SectionHeader | `default`, `centered` | `title, subtitle, action` |
| breadcrumbs/Breadcrumbs | — | `items` (+ BreadcrumbList JSON-LD, Part 5) |
| product-card/ProductCard | `grid`, `rail`, `compact` | `product, priority?` (+ `ProductCardActions` client leaf) |
| countdown/Countdown | `inline`, `banner` | `endsAt, serverNow` (D-034) |
| locale-switcher/LocaleSwitcher | `header`, `footer` | — |
| consent-banner/ConsentBanner | `bar` | Part 5 |
| json-ld/JsonLd | — | `data` (safe serialization, ask per §14.4 — Part 5) |
| money/Money | — | `amount, locale` (wrapper over PriceTag formatting for plain text) |

## Audit additions (D-136–D-142) — APPROVED

| Component | Folder | Variants / props | Notes |
|---|---|---|---|
| AnnouncementBar | `shared/announcement-bar` | `messages[]`, `href?` | server component; CSS marquee, paused by `prefers-reduced-motion`; **fixed height** (D-139, D-144) |
| CategoryChips | `shared/category-chips` | `items[{ label, href, active }]` | crawlable links, horizontal scroll on mobile |
| QuickAddTrigger | `shared/product-card/quick-add` | `productSlug` | tiny client leaf on each card |
| QuickAddSizePicker | `shared/quick-add-picker` | — (reads `useQuickAdd`) | ONE instance in layout, `next/dynamic` on first open; Popover on desktop, Drawer bottom on mobile (D-138) |
| LoadMore | `shared/load-more` | `hasMore, loading, onLoad, nextHref` | renders `<a href="?page=n">` progressively enhanced into a button (D-136) |
| SearchModal | `shared/search-modal` | — | mobile only; desktop uses inline `SearchBar` (D-140) |
| NewsletterForm | `shared/newsletter` | `variant: footer` | RHF + Zod; BotID Basic |
| ProductRail / TabbedRail | `shared/product-rail` | `title, items, viewAllHref` / `tabs` | home and landing section types (D-139) |
| PromoBanner / HeroBanner | `shared/banner` | `desktopImage, mobileImage, alt, href, priority?` | one `<picture>`-style art direction via `next/image` `getImageProps` **(unverified API, check at M4)** |

- `ProductCard` shows `fitLabel` (D-137).
- `Pagination` stays, for crawlable links.
- PDP: `SizeGuideModal` (Modal + size-guide table, shared with the `/size-guide` page table component).

## Site menu and header (D-208, M2) — replaces the hover mega menu

The walkthrough (teach-back §3, §17.4) has **no hover menu**: everything is behind ☰. `reference/header-mega-menu.md`
is kept for reference only. Built in M2 under `components/layout/`:

| Piece | Where | Notes |
|---|---|---|
| AnnouncementBar | `layout/announcement-bar` | CSS marquee (`styles/marquee.css`), fixed height, not sticky, still with reduced motion |
| SiteHeader | `layout/header` | sticky row: MenuButton (C), Logo, AudienceNav (md+), SearchLink, account/bag IconButton links, ThemeToggle (md+); HeaderScroll (C) hides on scroll down |
| SiteMenu / MenuPanel (C) | `layout/menu` | Drawer `nav` + Tabs per audience (links server-rendered); help links; phones: Dark theme row + LocaleSwitcher |
| SiteFooter | `layout/footer` | NewsletterForm (C, not connected until M3), two link columns, LocaleSwitcher, copyright |
| NavLink | `shared/nav-link` | text link, hover 70% opacity |
| LocaleSwitcher | `shared/locale-switcher` | one variant (links); same page + query in the other language |
| Form / TextField (C) | `shared/form` | react-hook-form wrapper + text field (§1A.6) |

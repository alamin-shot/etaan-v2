# Component catalogue (§1A.7)

Read this before building anything. Prop types live in `src/types/components/ui/`. Square corners (D-183), tokens from
`src/styles/tokens*.css`, both themes. Preview every component at `/dev/ui` (dev only, D-193).
"C" = client component (`"use client"`).

## ui/

| Component                                                                                                            | Purpose                                                                                                                       | Variants                                                                    | Props                                                                                            |
| -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| VisuallyHidden                                                                                                       | text for screen readers only                                                                                                  | —                                                                           | `children, as?`                                                                                  |
| Icon                                                                                                                 | own SVG icon set (D-196), 1.5 stroke                                                                                          | —                                                                           | `name, size: 16\|20\|24, label?` (hidden unless `label`)                                         |
| Skeleton                                                                                                             | placeholder shape (aria-hidden)                                                                                               | `text`, `rect`, `circle`                                                    | `variant, lines?, className`                                                                     |
| Badge                                                                                                                | small status label                                                                                                            | `neutral`, `sale`, `new`, `low-stock`, `out-of-stock`, `success`, `warning` | `variant, size: sm\|md, children`                                                                |
| Card                                                                                                                 | base surface                                                                                                                  | `plain`, `outlined`, `elevated`                                             | `variant, padding, as?, children`                                                                |
| PriceTag                                                                                                             | poisha → whole Taka, "৳1,250" (D-197)                                                                                         | `default`, `sale`, `large`                                                  | `amount, compareAt?, srLabels?`                                                                  |
| Button                                                                                                               | every text button / button-styled link                                                                                        | `primary`, `secondary`, `outline`, `ghost`, `link`, `danger`                | `variant, size, fullWidth, iconLeft?, iconRight?, loading?, loadingLabel?, href?, ref?` + native |
| IconButton                                                                                                           | icon-only button; with `href` a Next Link (D-209)                                                                             | same as Button                                                              | `label` (required), `icon, variant, size, href?` + native                                        |
| FieldShell                                                                                                           | label + control + hint + error                                                                                                | —                                                                           | `id, label, hint?, error?, hideLabel?, required?`                                                |
| Input                                                                                                                | text input (RHF-ready)                                                                                                        | `default`, `error`                                                          | `label, hint?, error?, prefix?, suffix?, size, hideLabel?` + native                              |
| Textarea                                                                                                             | multi-line text                                                                                                               | `default`, `error`                                                          | `label, hint?, error?, showCounter?` + native                                                    |
| Checkbox                                                                                                             | single check                                                                                                                  | —                                                                           | `label, description?, error?` + native                                                           |
| Radio / RadioGroup                                                                                                   | one-of choice                                                                                                                 | `default`, `cards`                                                          | group: `name, legend, options, value?, onChange?, error?`                                        |
| Switch                                                                                                               | on/off (`role="switch"`)                                                                                                      | —                                                                           | `label, description?` + native                                                                   |
| Swatch                                                                                                               | colour/size choice (radio); sold out stays selectable                                                                         | `colour`, `size`, `pill`                                                    | `label, colour?, soldOut?, soldOutLabel?` + native                                               |
| Lightbox (C)                                                                                                         | full-screen photos in a native dialog: swipe/arrow keys, pinch, double-tap or click to zoom; load with `next/dynamic`         | `LightboxProps`                                                             |
| QuantityStepper                                                                                                      | − value + within min..max                                                                                                     | `default`, `compact`                                                        | `value, min, max, onChange, labels, disabled?`                                                   |
| Modal (C)                                                                                                            | native `<dialog>` (D-190)                                                                                                     | `center`, `fullscreen-mobile`                                               | `open, onClose, title, closeLabel, children, footer?`                                            |
| Drawer (C) default `auto` = bottom sheet < md, right ≥ md (D-206); swipe-to-close (D-207); `nav` = site menu (D-209) | side panel on `<dialog>`                                                                                                      | `auto`, `left`, `right`, `bottom`, `nav`                                    | same as Modal + `side`, `closePosition: end\|start`                                              |
| Popover (C)                                                                                                          | floating panel by an anchor (D-191, D-199)                                                                                    | —                                                                           | `open, onClose, anchorRef, placement?, matchWidth?, role?, label?`                               |
| Tooltip (C)                                                                                                          | hover/focus help, Esc hides                                                                                                   | `top`, `bottom`                                                             | `content, side, children` (one focusable element)                                                |
| Dropdown (C)                                                                                                         | menu button                                                                                                                   | —                                                                           | `label, items[{ id, label, href?, icon? }], onSelect?, placement?`                               |
| Select (C)                                                                                                           | custom listbox select                                                                                                         | `default`, `error`                                                          | `label, options, value?, onChange, placeholder, name?, hint?, error?`                            |
| Tabs (C) / TabLinks                                                                                                  | tabs in the page / links (§13); no visible scrollbar (D-205); sliding underline + panel, `TabLinksPanel` for URL tabs (D-206) | `underline`, `pills`                                                        | `label, items[{ id, label, content \| href }], value, onChange` (Tabs)                           |
| Accordion                                                                                                            | native `<details>`, 300 ms open/close where supported (D-205)                                                                 | `multiple`, `single` (needs `name`)                                         | `items[{ id, title, content, defaultOpen? }], variant, name?`                                    |
| Pagination                                                                                                           | crawlable page links; compact list on phones (D-207)                                                                          | `numbers`, `simple`                                                         | `page, totalPages, hrefFor, labels`                                                              |
| RatingDisplay / RatingInput (C)                                                                                      | stars (half steps) / star radio group                                                                                         | —                                                                           | display: `value, label, max?, size?`; input: `name, legend, value?, onChange, starLabel`         |
| Slider (C) / RangeSlider (C)                                                                                         | native range inputs, filled track                                                                                             | —                                                                           | `label, min, max, step?, value, onChange, formatValue?`; range: `thumbLabels`                    |
| Carousel (C)                                                                                                         | scroll-snap rail or gallery, swipe + keys; `gallery-grid` = swipe on phones, two columns from md (D-220)                      | `rail`, `gallery`                                                           | `label, items, labels, loop?, onIndexChange?`                                                    |
| Calendar (C)                                                                                                         | month grid, keyboard, min/max (Intl, Asia/Dhaka today)                                                                        | —                                                                           | `value?, onChange, min?, max?, labels, today?`                                                   |
| DatePicker (C)                                                                                                       | button trigger + Calendar in a Popover                                                                                        | `default`, `error`                                                          | Calendar props + `label, placeholder, hint?, error?, name?`                                      |

## shared/

| Component                    | Purpose                                                                         | Variants                          | Props                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------- |
| loader/Loader                | the ONLY loader (§6); pure CSS                                                  | `fullscreen`, `section`, `inline` | `variant, label?` (translated), `className`                                     |
| theme-script/ThemeScript     | no-flash theme script in `<head>` of both root layouts                          | —                                 | —                                                                               |
| theme-toggle/ThemeToggle (C) | light/dark switch (D-182, D-187)                                                | `icon`, `row`                     | `labels { toDark, toLight, row }, variant?, onChange?(next)`                    |
| skeleton/*                   | ProductCard, ProductGrid, ProductDetail, Cart, List skeletons (no layout shift) | —                                 | `count?` (grid, cart, list), `className`                                        |
| error-view/ErrorView         | one error look for error / global-error / not-found / failed sections           | `page`, `section`                 | `title, description?, action?`                                                  |
| nav-link/NavLink             | text link for header/menu/footer, hover 70% opacity                             | —                                 | `href, children, className?, aria-current?`                                     |
| form/Form (C)                | react-hook-form wrapper (§1A.6); no `onSubmit` = not connected yet              | —                                 | `form, onSubmit?, children, className?, aria-label?`                            |
| form/TextField (C)           | text-like field wired to the surrounding Form                                   | —                                 | `name, label, type?, autoComplete?, placeholder?, hint?, hideLabel?, required?` |

## layout/ (M2, D-208)

| Component                        | Purpose                                                                                                                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| skip-link/SkipLink               | "Skip to content" → `<main id="main">`                                                                                                                                                                                         |
| announcement-bar/AnnouncementBar | offers marquee from `getNavigationCached` (G-05)                                                                                                                                                                               |
| header/SiteHeader                | announcement bar + sticky header (HeaderScroll C, MenuButton C, Logo, AudienceNav, HeaderActions, SearchLink) + SiteMenu                                                                                                       |
| menu/SiteMenu → MenuPanel (C)    | ☰ menu: audience tabs (MenuAudienceLinks), MenuExtras                                                                                                                                                                         |
| footer/SiteFooter                | NewsletterForm (`newsletter/`: plain server HTML form, swapped for NewsletterFormLive (C) near the screen or on focus, D-222; loading button, `role="status"` outcome line with reserved height), FooterColumn ×2, FooterLegal |

## shared/ catalog (M4, D-218)

| Component                        | Purpose                                                                                                         | Props                                                         |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| json-ld/JsonLd                   | `<script type="application/ld+json">`, `<` escaped (D-106)                                                      | `data`                                                        |
| breadcrumbs/Breadcrumbs          | `/`-separated trail, current item bold + `aria-current`                                                         | `label, items`                                                |
| product-card/ProductCard         | server card: 4:5 image (+ hover image on fine pointers), badges, name, fit, price; whole card one link          | `product, labels, sizes, priority?, imageOnly?`               |
| product-rail/ProductRail         | heading + Carousel of cards (RailCarousel C) + optional "View all"                                              | `title, products, labels, viewAll?, headingLevel, hideTitle?` |
| content-sections/ContentSections | maps CMS sections to HeroBanner, TileGrid, TabbedRail, ProductRailSection; first gets priority                  | `sections, heroHeading?`                                      |
| skeleton/ProductCardSkeleton     | 4:5 card placeholder                                                                                            | —                                                             |
| listing/ListingToolbar           | DensityToggle (C) + FilterDrawer (C: facets, price, in stock, sort) in Suspense                                 | `ListingToolbarProps`                                         |
| listing/ListingResults           | server dynamic hole: reads `searchParams`, restores pages, grid + LoadMore (C) + PageLinks + JSON-LD            | `ListingResultsProps`                                         |
| listing/EmptyResults             | no matches + "remove all" link                                                                                  | `title, text, linkLabel, href`                                |
| size-guide/SizeGuidePanel        | size buttons (SizeMeasurements C), cm/inch table, garment diagram, how to measure; columns follow its own width | `guide`                                                       |
| simple-page/SimplePage           | page directly under Home: breadcrumb + JSON-LD, h1, content (search, content pages, size guide)                 | `title, children`                                             |
| simple-page/JumpLinks            | "On this page" anchor links                                                                                     | `label, items`                                                |
| listing/ListingResultsView       | grid + count + LoadMore + PageLinks from loaded data; `q` switches Load more to search                          | `ListingResultsViewProps`                                     |

## features/search (D-221)

SearchLauncher (C, in `launcher/`, imported from `features/search/launcher`, header: opens the dialog, a plain link to `/search` without JavaScript), SearchDialog (C, loaded on first open), SearchField (C, input + button), SearchPageForm (C, the field on `/search`), SearchSuggestions with SuggestedCategories and SuggestedProducts.

## shared/ + features/session (M5 batch 4)

| Component                                                             | Purpose                                                                                                                                           | Props                                        |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| shared/toast/Toaster (C)                                              | the app's only toast area; `role="status"`, polite, bottom, `z-toast`                                                                             | `ToasterProps` (`closeLabel`)                |
| shared/toast/Toast                                                    | one toast: text + ✕                                                                                                                               | `ToastProps`                                 |
| shared/login-prompt/LoginPrompt                                       | non-blocking login banner (never a modal): title?, text, action link?, "Not now", ✕, `children` slot; pair with `useLoginPrompt` in a client leaf | `LoginPromptProps`                           |
| features/session/SessionLayer                                         | server: loads `auth`/`common` text, renders AuthSync, SessionWatcher, RefreshOverlay, Toaster (shop layout)                                       | —                                            |
| features/session/AuthSync (C), SessionWatcher (C), RefreshOverlay (C) | render nothing / the shared fullscreen Loader after 400 ms of refresh                                                                             | `SessionWatcherProps`, `RefreshOverlayProps` |

## Auth (M5 batch 5, D-239)

| Component                     | Purpose                                                                                                                              | Props                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| shared/form/CheckboxField (C) | checkbox wired to `<Form>` (label may hold links)                                                                                    | `CheckboxFieldProps` |
| shared/form/PhoneField (C)    | BD mobile number, visible `+880` prefix, `tel` keyboard                                                                              | `PhoneFieldProps`    |
| shared/form/OtpField (C)      | 6-digit code, `one-time-code` autofill, numeric keyboard                                                                             | `OtpFieldProps`      |
| shared/form/FormAlert         | the form's message line: `error` (alert) or `info` (status)                                                                          | `FormAlertProps`     |
| features/auth/AuthCard        | auth page frame: narrow column + h1                                                                                                  | `title, children`    |
| features/auth/CodeStep (C)    | sign-in code step (SMS or email): "sent to" line, code field, hint?, keep signed in, Continue, resend countdown, change number/email | `CodeStepProps`      |

## Auth: Google / Facebook (M5 batch 7, D-243)

No new shared components. `ui/button` now also exports `buttonClasses` so plain links (the OAuth buttons) look like the outline Button.

## Account (M5 batch 8, D-247)

No new shared components. `features/auth/CodeStep` gained `showRemember?` (default true) and `verifyingLabel?` (default "Signing in…"), used by the add-phone/email flow on /account.

## Admin (A1, D-250)

- `shared/form/PasswordField` — password input with show/hide; props as TextField.
- `shared/admin/`: AdminErrorView, StatCard (KPI + change), AuditTimeline, IdleWarning, CommandPalette + PaletteResults, charts/LineChart (server SVG, d3) + ChartTable.
- `layout/admin/`: AdminShell, StaffConsole, AdminSidebar, AdminSidebarUser, AdminNavList, AdminMobileNav, AdminTopbar, AdminBreadcrumb (C), AdminThemeSwitch (C; `iconsOnly?`), AdminBrand (`centered?`), AdminUserMenu, PaletteButton, AdminSessionWatcher.

## Admin lists (A2 batch 2, D-259)

- `ui/money-input/MoneyInput` (C) — whole-Taka price box with ৳ prefix; `value`/`onChange` in poisha (null = empty); other Input props.
- `shared/form/MoneyField` (C) — MoneyInput wired to the surrounding Form; `name, label, hint?, required?`.
- `shared/confirm-dialog/ConfirmDialog` (C) — Modal with Cancel + danger confirm; `open, title, message, confirmLabel, closeLabel, onConfirm, onCancel, t, requireText?, pending?, pendingLabel?`.
- `shared/admin/data-table/DataTable` (C) — server-sorted admin table, sticky header, sr caption, optional tick boxes; `caption, rows, columns, rowId, rowName, t, sort?, onSort?, selection?, density?`.
- `shared/admin/list/FilterBar` (C) — search + select filters in the URL; `filters, t`. `BulkActionBar` — `count, actions, onClear, t` (an action is a button `onSelect`, or a download link `href`). `ListSummary` — `page, pageSize, total, t`. `StatusBadge` — `status, label`.

## Form fields (A2 batch 4, D-262)

- `SelectField` (`shared/form`) — our Select wired to react-hook-form; props `name`, `label`, `options`, `nullable` (empty = null), `hint`.
- `TextareaField` (`shared/form`) — Textarea wired to react-hook-form; props `name`, `label`, `maxLength` (counter), `hint`.
- `Form` gains optional `onInvalid(errors)` (the editor opens the first tab with an error).

## Admin design (plan 20, D-273)

- `ui/avatar/Avatar` — round tile with initials (decorative); `name, className?`.
- `ui/segmented/SegmentedControl` — a few choices side by side, one active (`aria-pressed`); `label, options {value,label,icon?}, value, onChange, iconsOnly?`.
- `shared/admin/AdminIcon` — Icon plus the admin-only shapes; use it in admin screens.
- `shared/breadcrumbs/Breadcrumbs` gains `separator?: "slash" | "chevron"`.
- `shared/theme-script/ThemeScript` gains `app?: "shop" | "admin"`. `ThemeToggle` (shop) no longer has `onChange`.
- Colours and corners of shared pieces come from role tokens: `bg-primary text-on-primary`, `text-accent`, `bg-accent-soft`, `rounded-control | card | tick | badge`.

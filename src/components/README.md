# Component catalogue (§1A.7)

Read this before building anything. Prop types live in `src/types/components/ui/`. Square corners (D-183), tokens from
`src/styles/tokens*.css`, both themes. Preview every component at `/dev/ui` (dev only, D-193).
"C" = client component (`"use client"`).

## ui/

| Component                                                                                                            | Purpose                                                                                                                       | Variants                                                                                                                                                | Props                                                                                            |
| -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| VisuallyHidden                                                                                                       | text for screen readers only                                                                                                  | —                                                                                                                                                       | `children, as?`                                                                                  |
| Icon                                                                                                                 | own SVG icon set (D-196), 1.5 stroke                                                                                          | —                                                                                                                                                       | `name, size: 16\|20\|24, label?` (hidden unless `label`)                                         |
| Skeleton                                                                                                             | placeholder shape (aria-hidden)                                                                                               | `text`, `rect`, `circle`                                                                                                                                | `variant, lines?, className`                                                                     |
| Badge                                                                                                                | small status label                                                                                                            | `neutral`, `sale`, `new`, `low-stock`, `out-of-stock`, `success`, `warning`, `pill-success`, `pill-warning`, `pill-neutral` (rounded with a dot, admin) | `variant, size: sm\|md, children`                                                                |
| Card                                                                                                                 | base surface                                                                                                                  | `plain`, `outlined`, `elevated`                                                                                                                         | `variant, padding, as?, children`                                                                |
| PriceTag                                                                                                             | poisha → whole Taka, "৳1,250" (D-197)                                                                                         | `default`, `sale`, `large`                                                                                                                              | `amount, compareAt?, srLabels?`                                                                  |
| Button                                                                                                               | every text button / button-styled link                                                                                        | `primary`, `secondary`, `outline`, `ghost`, `link`, `danger`                                                                                            | `variant, size, fullWidth, iconLeft?, iconRight?, loading?, loadingLabel?, href?, ref?` + native |
| IconButton                                                                                                           | icon-only button; with `href` a Next Link (D-209)                                                                             | same as Button                                                                                                                                          | `label` (required), `icon, variant, size, href?` + native                                        |
| FieldShell                                                                                                           | label + control + hint + error                                                                                                | —                                                                                                                                                       | `id, label, hint?, error?, hideLabel?, required?`                                                |
| Input                                                                                                                | text input (RHF-ready)                                                                                                        | `default`, `error`                                                                                                                                      | `label, hint?, error?, prefix?, suffix?, size, hideLabel?` + native                              |
| Textarea                                                                                                             | multi-line text                                                                                                               | `default`, `error`                                                                                                                                      | `label, hint?, error?, showCounter?` + native                                                    |
| Checkbox                                                                                                             | single check                                                                                                                  | —                                                                                                                                                       | `label, description?, error?` + native                                                           |
| Radio / RadioGroup                                                                                                   | one-of choice                                                                                                                 | `default`, `cards`                                                                                                                                      | group: `name, legend, options, value?, onChange?, error?`                                        |
| Switch                                                                                                               | on/off (`role="switch"`)                                                                                                      | —                                                                                                                                                       | `label, description?` + native                                                                   |
| Swatch                                                                                                               | colour/size choice (radio); sold out stays selectable                                                                         | `colour`, `size`, `pill`                                                                                                                                | `label, colour?, soldOut?, soldOutLabel?` + native                                               |
| Lightbox (C)                                                                                                         | full-screen photos in a native dialog: swipe/arrow keys, pinch, double-tap or click to zoom; load with `next/dynamic`         | `LightboxProps`                                                                                                                                         |
| QuantityStepper                                                                                                      | − value + within min..max                                                                                                     | `default`, `compact`                                                                                                                                    | `value, min, max, onChange, labels, disabled?`                                                   |
| Modal (C)                                                                                                            | native `<dialog>` (D-190)                                                                                                     | `center`, `fullscreen-mobile`                                                                                                                           | `open, onClose, title, closeLabel, children, footer?`                                            |
| Drawer (C) default `auto` = bottom sheet < md, right ≥ md (D-206); swipe-to-close (D-207); `nav` = site menu (D-209) | side panel on `<dialog>`                                                                                                      | `auto`, `left`, `right`, `bottom`, `nav`                                                                                                                | same as Modal + `side`, `closePosition: end\|start`                                              |
| Popover (C)                                                                                                          | floating panel by an anchor (D-191, D-199)                                                                                    | —                                                                                                                                                       | `open, onClose, anchorRef, placement?, matchWidth?, role?, label?`                               |
| Tooltip (C)                                                                                                          | hover/focus help, Esc hides                                                                                                   | `top`, `bottom`                                                                                                                                         | `content, side, children` (one focusable element)                                                |
| Dropdown (C)                                                                                                         | menu button                                                                                                                   | —                                                                                                                                                       | `label, items[{ id, label, href?, icon? }], onSelect?, placement?`                               |
| Select (C)                                                                                                           | custom listbox select                                                                                                         | `default`, `error`                                                                                                                                      | `label, options, value?, onChange, placeholder, name?, hint?, error?`                            |
| Tabs (C) / TabLinks                                                                                                  | tabs in the page / links (§13); no visible scrollbar (D-205); sliding underline + panel, `TabLinksPanel` for URL tabs (D-206) | `underline`, `pills`                                                                                                                                    | `label, items[{ id, label, note?, content \| href }], value, onChange` (Tabs)                    |
| Accordion                                                                                                            | native `<details>`, 300 ms open/close where supported (D-205)                                                                 | `multiple`, `single` (needs `name`)                                                                                                                     | `items[{ id, title, content, defaultOpen? }], variant, name?`                                    |
| Pagination                                                                                                           | crawlable page links; compact list on phones (D-207)                                                                          | `numbers`, `simple`                                                                                                                                     | `page, totalPages, hrefFor, labels`                                                              |
| RatingDisplay / RatingInput (C)                                                                                      | stars (half steps) / star radio group                                                                                         | —                                                                                                                                                       | display: `value, label, max?, size?`; input: `name, legend, value?, onChange, starLabel`         |
| Slider (C) / RangeSlider (C)                                                                                         | native range inputs, filled track                                                                                             | —                                                                                                                                                       | `label, min, max, step?, value, onChange, formatValue?`; range: `thumbLabels`                    |
| Carousel (C)                                                                                                         | scroll-snap rail or gallery, swipe + keys; `gallery-grid` = swipe on phones, two columns from md (D-220)                      | `rail`, `gallery`                                                                                                                                       | `label, items, labels, loop?, onIndexChange?`                                                    |
| Calendar (C)                                                                                                         | month grid, keyboard, min/max (Intl, Asia/Dhaka today)                                                                        | —                                                                                                                                                       | `value?, onChange, min?, max?, labels, today?`                                                   |
| DatePicker (C)                                                                                                       | button trigger + Calendar in a Popover                                                                                        | `default`, `error`                                                                                                                                      | Calendar props + `label, placeholder, hint?, error?, name?`                                      |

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

| Component                        | Purpose                                                                                                                                                                                                                                               |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| skip-link/SkipLink               | "Skip to content" → `<main id="main">`                                                                                                                                                                                                                |
| announcement-bar/AnnouncementBar | offers marquee from `getNavigationCached` (G-05)                                                                                                                                                                                                      |
| header/SiteHeader                | announcement bar + sticky header (HeaderScroll C, MenuButton C, Logo, AudienceNav, HeaderActions, SearchLink) + SiteMenu                                                                                                                              |
| menu/SiteMenu → MenuPanel (C)    | ☰ menu: audience tabs (MenuAudienceLinks), MenuExtras                                                                                                                                                                                                |
| footer/SiteFooter                | NewsletterForm (`newsletter/`: plain server HTML form, swapped for NewsletterFormLive (C) near the screen or on focus, D-222; loading button, `role="status"` outcome line with reserved height), FooterColumn ×2, FooterContact (D-316), FooterLegal |

## shared/ catalog (M4, D-218)

| Component                        | Purpose                                                                                                         | Props                                                         |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| json-ld/JsonLd                   | `<script type="application/ld+json">`, `<` escaped (D-106)                                                      | `data`                                                        |
| breadcrumbs/Breadcrumbs          | `/`-separated trail, current item bold + `aria-current`                                                         | `label, items`                                                |
| product-card/ProductCard         | server card: 4:5 image (+ hover image on fine pointers), badges, name, fit, price; whole card one link          | `product, labels, sizes, priority?, imageOnly?`               |
| product-rail/ProductRail         | heading + Carousel of cards (RailCarousel C) + optional "View all"                                              | `title, products, labels, viewAll?, headingLevel, hideTitle?` |
| content-sections/ContentSections | maps CMS sections to HeroBanner, TileGrid, TabbedRail, ProductRailSection; first gets priority                  | `sections, heroHeading?, afterFirst?, fixedVideo?`            |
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
- `shared/admin/`: AdminErrorView, StatCard (KPI card; `label, kpi, icon, tone, t`; good/bad colour from `kpiDelta`), StatTile (the plain card shell; `label, value, icon, tone, children?`), PageHeader (h1 row; `title, description?, children?` = actions), Panel (titled card; `id, title, description?, className?`), MeterBar (thin bar; `percent, tone?`), AuditTimeline, IdleWarning, CommandPalette + PaletteResults, charts/AreaChart (server SVG, d3; `points, label, legend`; its read-out ChartCursor is C) + ChartTable. The index is for Server Components; "use client" files import the single file (D-275).
- `layout/admin/`: AdminShell, StaffConsole, AdminSidebar, AdminSidebarUser, AdminNavList, AdminMobileNav, AdminTopbar, AdminBreadcrumb (C), AdminThemeSwitch (C; `iconsOnly?`), AdminBrand (`centered?`), AdminUserMenu, PaletteButton, AdminSessionWatcher.

## Admin lists (A2 batch 2, D-259)

- `ui/money-input/MoneyInput` (C) — whole-Taka price box with ৳ prefix; `value`/`onChange` in poisha (null = empty); other Input props.
- `shared/form/MoneyField` (C) — MoneyInput wired to the surrounding Form; `name, label, hint?, required?`.
- `shared/confirm-dialog/ConfirmDialog` (C) — Modal with Cancel + danger confirm; `open, title, message, confirmLabel, closeLabel, onConfirm, onCancel, t, requireText?, pending?, pendingLabel?`.
- `shared/admin/data-table/DataTable` (C) — server-sorted admin table, sticky header, sr caption, optional tick boxes; `caption, rows, columns, rowId, rowName, t, sort?, onSort?, selection?, density?, card?` (`card(row)`: phones show `CardList`, same ticks and sorting, instead of the table).
- `shared/admin/list/FilterBar` (C) — search + select filters in the URL; `filters, more?, t` (`more` waits behind "More filters (n)"). `BulkActionBar` — `count, actions, onClear, t` (an action is a button `onSelect`, or a link `href`: a download, or a new tab with `newTab`). `ListSummary` — `page, pageSize, total, t`. `StatusBadge` — `status, label`. `ListEmpty` — `text, children` (the way out, e.g. Clear filters).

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

## Admin design, batch D (plan 20, D-277)

- `ui/dropdown/MenuPopover` (C) — the open menu itself, used by Dropdown and by a table's shared row menu. Dropdown items gain `danger?` (red, for Delete).
- `ui/button/Button` as a link gains `prefetch?: false` (long lists).
- `shared/admin/data-table/TableFrame` — card, scroll area and caption around an admin table. DataTable, CategoriesTable.
- `shared/admin/SaveBar` — an editor's save bar: shows only while something changed (`always` for a new item), says "Unsaved changes" or the saved message; `always?, dirty, saving, saved, save, savingLabel, onDiscard, t`.
- `shared/admin/ShortTime` — short date, full date on hover and for screen readers; `time` (from `staffTime`).
- `shared/admin/EditorTitle` — back link, title and badges above an editor.
- `shared/admin/list/MenuBadge` — "in the shop menu" or "hidden" for a category.

## Page SEO (L4, D-278)

- `shared/admin/seo/GooglePreview` — how a page may look in Google; `siteName, url, title, description, t`.
- `shared/admin/seo/SeoFields` (C) — search title (with counter) + description (with counter) + live GooglePreview inside a Form with fields `seoTitle`/`seoDescription`; `siteName, url, withBrand?, defaults? | fallbackFields?, labels, hints, t`. Page SEO editor and category editor.

## Cart (L5, D-280)

| Component                                                  | Purpose                                                                             | Props                                    |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------- |
| features/cart/AddToBagButton (C)                           | product page "Add to bag"; asks for a size first; message line with reserved height | `skuId?, skuNow, soldOut, label, labels` |
| features/cart/CartBagButton (C)                            | header bag; opens the drawer; count badge over the icon (no layout shift)           | `label, countLabel`                      |
| features/cart/CartArea                                     | server: cart text for CartLayer + QuickAddLayer (shop layout)                       | —                                        |
| features/cart/CartLayer (C) → CartDrawerView (lazy)        | bag drawer: lines, subtotal, View bag, Checkout, empty state                        | `labels, soldOutLabel`                   |
| features/cart/CartLine (C) / CartLineView                  | one line: photo, name, colour/size, stepper (max = server limit), price, remove     | `line, labels`                           |
| features/cart/QuickAddTrigger (C)                          | card "+" (in ProductCard, hidden when sold out)                                     | `target, label`                          |
| features/cart/QuickAddLayer (C) → QuickAddSheetView (lazy) | the one shared size sheet                                                           | `labels, soldOutLabel`                   |
| shared/toast/Toast                                         | now takes an optional `action` (e.g. "View bag")                                    | `ToastProps`                             |

## Bag page, checkout and orders (L6–L8, D-283)

| Component                           | Purpose                                                                      | Props                             |
| ----------------------------------- | ---------------------------------------------------------------------------- | --------------------------------- |
| features/cart/CartLineList          | the bag's lines, for the drawer and `/cart`                                  | `cart, labels, onNavigate?`       |
| features/cart/CartSummary           | subtotal, delivery note, CheckoutButton                                      | `cart, labels, children?`         |
| features/cart/CartEmpty             | empty bag with "Continue shopping"                                           | `labels, onClose?`                |
| features/cart/CheckoutButton (C)    | starts the checkout; says why it can't                                       | `labels, blocked`                 |
| features/store-contact/StoreContact | the shop's phone, email, address, hours, social links (footer, contact page) | `contact, names`                  |
| features/orders/OrderLines          | items, read only (checkout summary, order page)                              | `lines, t`                        |
| features/orders/OrderTotals         | subtotal, delivery, total                                                    | `pricing, t`                      |
| features/orders/AddressBlock        | name, phone, address, note                                                   | `address`                         |
| features/orders/DeliveryTime        | days and zone                                                                | `delivery, t`                     |
| shared/form/RadioGroupField (C)     | RadioGroup wired to `<Form>`                                                 | `name, legend, options, variant?` |
| shared/terms-notice/TermsNotice     | one line with Terms and Privacy links                                        | `text, terms, privacy`            |

## Order pages (L9–L11, D-284, D-285)

- `features/orders/OrderTimeline` — every step with its time; `timeline, t`. `CourierInfo` — courier, tracking number, link; `courier, t`. `PaymentLine` — what is paid or to pay. `OrderStatusBadge` — the customer's status words. `OrderDetails` — items, totals, address of one order. `OrderHelp` — the shop's phone (hidden until it is set). `OrderNotHere` — an order this visitor may not see.
- `features/address/AddressFields` (C) — name, phone, email, division → district, area, street, note, inside a Form; `t, districts, emailHint?` (customers only). Checkout and "Correct details" in the admin.
- `shared/admin/StatLinks` — count cards that open their list; `cards, current`. Products and orders.
- `shared/admin/ItemHistory` — audit entries of one product or order; `entityId`. Import it by its own path (it reads data).
- `shared/admin/list/ListPager`, `ListSkeleton` — paging and first-load shape of an admin list (`top?`: cards or tabs). FilterBar gains `kind: "date"` (`name, label, placeholder, labels`).
- `shared/admin/list/DeliveryBadge`, `MoneyBadge` — both order statuses for staff; `status, t`.

## Statistics and consent (L12, D-287)

| Component                                  | Purpose                                                                | Props                                     |
| ------------------------------------------ | ---------------------------------------------------------------------- | ----------------------------------------- |
| shared/consent-banner/ConsentBanner        | small bar at the bottom: Accept, Reject, Settings; moves nothing       | `t`, `onAccept`, `onReject`, `onSettings` |
| shared/consent-banner/LazyConsentSettings  | dialog with the statistics choice, loaded when opened                  | `open`, `t`, `onClose`                    |
| shared/consent-banner/CookieSettingsButton | "Cookie settings" in the footer (only with a GA id)                    | `label`                                   |
| features/analytics/AnalyticsLayer          | page views, web vitals, banner and Google's script for the shop layout | —                                         |
| features/analytics/TrackEvent              | sends one event when a server-rendered part shows                      | `event`, `onceKey?`                       |

`shared/form/Form`: pressed before the scripts are ready, a form does nothing (`method="dialog"`); a form with its own `action` (search) works without scripts.

- `shared/admin/contact/ContactButtons` (C) — call, WhatsApp and "Copy number"; `name, phone` (+8801…), `t`. `CallButton` — the call icon alone, for cards. Order page, orders cards.
- `shared/admin/StepLine` — how far something is, in one row; `label, steps: { id, label, note?, state: done | current | todo | problem, now }[]`. Order page.

## Plan 24 C–I (D-313)

- `shared/admin/ModulePage` — frame of an admin page; `title, description?, actions?, back?, skeleton?, narrow?, children` (streams).
- `shared/admin/Facts` — label and value pairs; `items, className?`. `EditorSkeleton` — an editor's first-load shape.
- `shared/admin/DownloadLink` — a file from our own address (CSV); `href, children`. Products, reports.
- `shared/admin/list/AdminList` — read-only list: table, cards on a phone, pages; `caption, rows, columns, card, rowId, rowName, pages?, empty?, t`. `ListEmpty` — its empty text.
- `shared/admin/editor/EditorForm` (C) — messages, fields, save bar, locked for viewers; `editor, isNew?, canSave, info?, ui`. `FieldCard` — a titled group of fields.
- `shared/admin/editor/FormDialog`, `ConfirmAction` (C) — a small form in a dialog (has its own form: never inside EditorForm); a button that asks first.
- `shared/admin/editor/OrderedList`, `ListItemCard` (C) — rows to add, move and remove; `name, itemName, max, add, empty, t, children(path)`.
- `shared/admin/media/ImageField` (C) — one picture with its description. `shared/admin/product/ProductPicker` (C) — search and add products.
- `shared/admin/NotesPanel` (C) — staff notes: write one, read all. Orders, customers.
- `shared/form/DateTimeField` (C) — day and time in Bangladesh time; `name, label, timeLabel, calendar, clear?`.
- `shared/discount-row/DiscountRow` — the discount line of a price summary. Bag, checkout, orders.
- `shared/admin/StaffAuthCard` — card of the staff sign-in and invitation pages.

## Plan 25 (D-319)

- `shared/admin/editor/DialogForm` (C) — a button that opens a small form in a dialog; `state` (from `useDialogForm`), `label, title, submit, variant?, labelNamed?, ui, children`. `TextDialog` (C) — the same with one text (a reason).
- `shared/admin/NewButton`, `NewLink`, `RowLink`, `PrintLink` — "New …" button for roles that may; the same as a link; a link in a list row; a link that opens a print page.
- `shared/admin/Amount` — money in a list, right-aligned digits; `money, minus?`. `StatTile` — one number with icon and colour; `label, value, icon, tone`.
- `shared/admin/Barcode` — Code 128 as an SVG. `shared/admin/print/{PrintPage,PrintBar,PrintButton}` — frame of every print page.
- `shared/admin/customers/CustomerMarks` — group, tags and "Blocked" of a customer.
- `shared/admin/product/` — also a picker for one colour and size with its stock (new order, purchases, stock count).
- `shared/admin/media/PhotoDropZone` — got `accept?` and `icon?` (the CSV import uses it).

## Plan 26 (D-322)

- `shared/admin/list/tools/` — `ItemMenu` (C) the ⋯ menu of a row; `kind, row, actions, t`. `ItemsBar` (C) for ticked rows. `RowTick`, `TickAll` (C). `SortLink` a heading that sorts. `ListSettings` (C) rows per page and columns. `ItemProblems` what was refused and where it is used.
- `shared/admin/list/views/` — saved views of a list, with the account.
- `shared/admin/side-panel/` (C) — quick view beside a list, on `ui/drawer`; ↑ ↓ go to the next row.
- `shared/admin/quick-add/` (C) — `SelectWithAdd`: a select with "add new"; `QuickAdd`: its small dialog.
- `shared/admin/editor/EditorDraft` (C) — offers unsaved fields after a reload. `SaveNextButton` (C) — "Save and add another"; on with `again` in `DialogForm`, `FormDialog`, `EditorForm`. `OutsideForm` (C) — a dialog's form inside another form.
- `shared/admin/NoteActions` (C) — correct or delete one's own note. `HeaderLink` — a link in the page header.
- `shared/admin/tasks/` — `TaskPanel` open tasks about one thing; `about, admin`. `TaskForm`, `TaskDone` (C). `TaskDue` the date, "Late" when past.
- `shared/admin/contact/SendMessage` (C) — pick a ready text and open WhatsApp; `name, phone, messages, t, closeLabel`. `shared/admin/orders/OrderMessages` fills the templates for one order.
- `shared/form/ColourField` (C) — a colour picker field.
- `ui/qr-code/QrCode` — a QR code as SVG, always black on white (`text, label`).
- `shared/admin/contact/OrderPerson` — address and contact buttons of an order, or that the data was removed (`address, t`).
- `shared/admin/editor/CategoryTicks` (`name`, `categories`): one tick per category; the form value is a list of `{ id, chosen }`.
- `shared/admin/media/video/VideoField` (C; `name`, `t`): one video with its description: upload in pieces, processing, a preview per screen. `shared/admin/media/UploadProgress` (`label`, `percent?`): a line and a bar.
- `shared/content-sections/banner-video/BannerVideo` (C; `video`, `labels`): plays over a banner's photo, with a pause button.
- `shared/admin/media/BannerPictures` (`path`, `t`, `photos`): the computer and phone picture of a banner. `ImageField` also takes `kind="icon"` (square PNG) and `withoutAlt`.

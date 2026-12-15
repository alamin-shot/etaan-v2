# Milestone 1: `ui/` build order — APPROVED (D-194)
> **D-238 (2026-12-16): English-only store.** Routes live in `src/app/(shop)/` with no language prefix; Bangla is removed. This plan is updated to match; the original bilingual reasoning is kept in DECISIONS (D-031, D-066, D-071, marked superseded).

Source: Part 2d catalogue (`02d-ui-catalogue.md`) + tokens (D-189). Every component: own folder + `index.ts`, prop types
in `src/types/components/ui/<name>.ts`, classes merged with `cn()` (`src/lib/cn.ts`, clsx + tailwind-merge, installed),
stateless (state via props; behaviour from small hooks in `src/hooks/common/`), square corners, focus ring token,
works in both themes. "S" = server-safe, "C" = `"use client"` leaf (reason given).

Shared conventions: `size: "sm" | "md" | "lg"` (heights 36 / 44 / 48 px), `variant`, `disabled`, `className`.

## Batch 0: foundations (no components)
`styles/tokens.css` (light + `[data-theme="dark"]`), `@custom-variant dark`, `lib/cn.ts`, `constants/theme/theme-script.ts`,
`shared/theme-script/ThemeScript` (S), wired into both root layouts; keyframes partial `styles/animations.css`.

## Batch 1: base pieces (all S)
| # | Component | Variants | Props |
|---|---|---|---|
| 1 | VisuallyHidden | — | `children, as?` |
| 2 | Icon | — | `name, size: 16\|20\|24, label?` (decorative = `aria-hidden`) |
| 3 | shared/loader/Loader | `fullscreen`, `section`, `inline` | `label?` (sr-only), §6 |
| 4 | Skeleton | `text`, `rect`, `circle` | `width?, height?, lines?` |
| 5 | Badge | `neutral`, `sale`, `new`, `low-stock`, `out-of-stock`, `success`, `warning` | `children, size` |
| 6 | Card | `plain`, `outlined`, `elevated` | `as?, padding: none\|sm\|md\|lg, children` |
| 7 | PriceTag | `default`, `sale`, `large` | `amount, compareAt?, currency: "BDT"` (needs `lib/money/format-money.ts`, poisha → ৳, D-029) |

## Batch 2: actions (S)
| # | Component | Variants | Props |
|---|---|---|---|
| 8 | Button | `primary`, `secondary`, `outline`, `ghost`, `link`, `danger` | `size, loading, iconLeft?, iconRight?, href?` (renders `Link`), `fullWidth, type` |
| 9 | IconButton | same as Button | `label` (required), `icon, size` |

## Batch 3: form controls (S markup; parent client leaf owns state)
| # | Component | Variants | Props |
|---|---|---|---|
| 10 | Input | `default`, `error` | `label, hint?, error?, prefix?, suffix?, type, size` + native input props |
| 11 | Textarea | `default`, `error` | `label, rows, maxLength?, showCounter?` |
| 12 | Checkbox | `default` | `checked, onChange, label, description?, indeterminate?` |
| 13 | Radio + RadioGroup | `default`, `cards` | `name, value, onChange, options[{ value, label, description?, disabled? }]` |
| 14 | Switch | `default` | `checked, onChange, label` (`role="switch"`) |
| 15 | Swatch | `colour`, `size` | `label, selected, disabled` (sold out: struck through, still focusable, D-033), `colour?` |
| 16 | QuantityStepper | `default`, `compact` | `value, min, max, onChange, disabled` |

## Batch 4: overlays (C: open state, focus, Esc)
| # | Component | Variants | Props |
|---|---|---|---|
| 17 | Popover | — | `open, onClose, anchorRef, side, children` |
| 18 | Tooltip | `default` | `content, side` (hover/focus micro-state, §10.5) |
| 19 | Dropdown | `menu` | `trigger, items[{ id, label, href?, icon? }], onSelect` |
| 20 | Select | `default`, `error` | `options, value, onChange, placeholder, label` (custom listbox, keyboard) |
| 21 | Modal | `center`, `fullscreen-mobile` | `open, onClose, title, children, footer?` |
| 22 | Drawer | `left`, `right`, `bottom` | `open, onClose, title, children, footer?` (300 ms slide) |

## Batch 5: navigation and disclosure
| # | Component | Variants | Props |
|---|---|---|---|
| 23 | Tabs (C) | `underline`, `pills` | `items[{ id, label, href? }], value, onChange?` (links when view state is in the URL) |
| 24 | Accordion (C) | `single`, `multiple` | `items[{ id, title, content }], openIds, onToggle` |
| 25 | Pagination (S) | `numbers`, `simple` | `page, totalPages, hrefFor(page)` (real links) |
| 26 | Rating (S display / C input) | `display`, `input` | `value, max, onChange?` |

## Batch 6: complex (C)
| # | Component | Variants | Props |
|---|---|---|---|
| 27 | Slider | `single`, `range` | `min, max, step, value, onChange, formatValue, label` |
| 28 | Carousel | `gallery`, `rail` | `items, index, onIndexChange, loop, label` (CSS scroll-snap, swipe + keys) |
| 29 | Calendar | `single` | `value, onChange, min?, max?` (`Intl` en-BD, no date package) |
| 30 | DatePicker | `default` | Input + Calendar in Popover; `value, onChange, min?, max?, label` |

## Same milestone (shared, per Part 5 M1)
ThemeToggle (`shared/theme-toggle`, C: icon + switch row, D-187) with `useTheme`; skeletons
(`ProductCardSkeleton`, `ProductGridSkeleton`, `ProductDetailSkeleton`, `CartSkeleton`, `ListSkeleton`); ErrorView
(`page`, `section`) wired into `error.tsx` / `global-error.tsx` / `not-found.tsx`; `src/components/README.md`;
`docs/AUDITS.md` (empty); a `/dev/ui` preview page? (question M1-U4).

## Open questions
- M1-U1: Modal/Drawer use the native `<dialog>` element (`showModal()`: built-in focus containment, Esc, top layer,
  inert background) instead of a focus-trap package?
- M1-U2: Popover/Tooltip/Dropdown/Select use the native `popover` attribute + a small positioning hook (CSS anchor
  positioning is not in every browser our users have, unverified)?
- M1-U3: tests: Vitest + Testing Library for each interactive component, axe check per component?
- M1-U4: a dev-only preview page to see every component in both themes (excluded from build/sitemap), or none?

## Status (2026-12-05)
- Batches 0–4 done (Icon D-196, PriceTag D-197, overlays D-190/D-191/D-199). Stopped after batch 4 for the visual review.
- Browser support (caniuse, data from MDN browser-compat-data):
  - `<dialog>`: Chrome 37+, Samsung Internet 4+, UC Browser 15.5 yes, iOS Safari 15.4+, Opera Mini no.
  - `popover`: Chrome / Android Chrome 114+, Samsung Internet 23+, iOS Safari 18.3+ (17.0–18.2 partial: no tap-outside close),
    Firefox 125+; **UC Browser 15.5 no, Opera Mini no, Android 6 and older (stuck on Chrome 106) no**.
  - Fallback (approved D-199, built): the positioning hook feature-detects `popover`; without it, the same component
    shows/hides with a `data-open` attribute + fixed positioning (the `popover` attribute is removed), and the hook adds Esc and outside-click close in both modes. Tested in Chromium with the API removed.
- 2026-12-05: icons calendar C / eye C (D-203); rounding always down (D-204). Batches 5–6 built; ThemeToggle + `ui` store,
  skeleton set, ErrorView wired into the route files, `docs/AUDITS.md` created. **M1 complete**, waiting for review.
- Differences from the table above: Accordion uses `defaultOpen` per item + `name` (native `<details>`), not `openIds`/`onToggle`;
  Rating is two components (`RatingDisplay`, `RatingInput`); Carousel manages its own
  index (`onIndexChange` reports it); DatePicker is a button trigger + Calendar in a Popover (no typed text input).

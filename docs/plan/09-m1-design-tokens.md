# Milestone 1: design tokens — APPROVED (D-189)
> **D-238 (2026-12-16): English-only store.** Routes live in `src/app/(shop)/` with no language prefix; Bangla is removed. This plan is updated to match; the original bilingual reasoning is kept in DECISIONS (D-031, D-066, D-071, marked superseded).

Approved so far: square corners (D-183), blue focus ring `#2563EB` (D-184), storefront light + dark with a toggle (D-182).
Contrast ratios computed with the WCAG 2.x formula (scratch script); M1 adds an automated test for every pair below.
Targets: text ≥ 4.5 : 1, UI parts and focus ring ≥ 3 : 1.

## 1. Colours (one dark palette, shared by the storefront and the admin)
| Token | Light | Dark | Contrast light / dark |
|---|---|---|---|
| `bg` | `#FFFFFF` | `#121212` | — |
| `bg-subtle` | `#F5F5F5` | `#1C1C1C` | — |
| `bg-inverse` (footer, primary button) | `#111111` | `#EDEDED` | — |
| `fg` on `bg` / on `bg-subtle` | `#111111` | `#EDEDED` | 18.9 / 16.0 · — / 14.6 |
| `fg-muted` on `bg` / on `bg-subtle` | `#6B6B6B` | `#A3A3A3` | 5.3 / 7.4 · 4.9 / 6.8 |
| `fg-inverse` on `bg-inverse` | `#FFFFFF` | `#121212` | 18.9 / 16.0 |
| `border` (decorative) | `#E5E5E5` | `#2E2E2E` | — |
| `border-strong` (inputs, selected swatch) | `#111111` | `#8A8A8A` | 18.9 / 5.4 |
| `sale` / `danger` on `bg` / on `bg-subtle` | `#C8102E` | `#FF6B6B` | 5.9 / 6.8 · 5.4 / 6.1 |
| `success` | `#1E7B34` | `#4ADE80` | 5.3 / 10.8 |
| `warning` | `#8A5A00` | `#FBBF24` | 5.9 / 11.2 |
| `focus` | `#2563EB` | `#60A5FA` | 5.2 / 7.4 (D-188) |
| `overlay` | `rgb(0 0 0 / .5)` | `rgb(0 0 0 / .7)` | — |
| `image-frame` | `#F5F5F5` | `#1C1C1C` | — |

`color-scheme: light` / `dark` is set per theme, so scrollbars and native controls match.

## 2. Product images in dark mode
- The image area uses `image-frame` (`#1C1C1C`), not a light box.
- No dimming: photos stay full brightness in both themes (D-188).

## 3. No-flash method (verified: next 16.4.6 `dist/docs/01-app/02-guides/preventing-flash-before-hydration.md` §Themes)
1. `(shop)/layout.tsx` renders `<html lang="en" data-theme="light" suppressHydrationWarning>`, so pages stay static.
2. The `<head>` holds one tiny inline script, a fixed string from `src/constants/theme/theme-script.ts`, rendered by the
   server component `shared/theme-script/ThemeScript.tsx`:
   `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`
   It runs before first paint. Only the two allowed values are accepted.
3. CSP option A already allows it (`script-src 'self' 'unsafe-inline'`, D-086); no nonce, so pages stay static.
4. `tokens.css` holds `[data-theme="dark"] { … }`; Tailwind 4 `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));`
   (`@custom-variant` confirmed in the installed tailwindcss 4.3.5).
5. The toggle is a client leaf: `useTheme` (in `src/hooks/theme/`) sets the attribute, saves `localStorage.theme`, and
   syncs other tabs with the `storage` event. Theme state lives in the `ui` store, read lazily from the `<html>` attribute.
6. The script runs once per full page load; the attribute on `<html>` stays across client navigations.

## 4. Toggle placement
- Header (desktop): an icon button (sun/moon) next to the account icon, 44 px target.
- Mobile: a row in the menu drawer, "Dark theme" with a Switch.
- Labels (`aria-label`, change with state): "Switch to dark theme" / "Switch to light theme".

## 5. Answers
- M1-D1 yes (D-185) · M1-D2 approved (D-186) · M1-D3 approved (D-187) · M1-D4 no dimming (D-188).

# A1 — Admin foundation (PLAN, waiting for approval)

> **D-269 (2026-12-19): the admin moved to `<domain>/admin`.** Wherever this plan says `admin.<domain>`, `admin.localhost` or "admin host", read `/admin` on the shop's domain; staff cookies are `__Secure-adm_*` with Path=/admin and SameSite=Strict; the staff API is `/admin/api/*`. Details: `docs/plan/19-admin-path-move.md`.

Status: **BUILT (D-250–D-253), waiting for review.** It builds on Part 7 (`07-admin-dashboard.md`) and on decisions D-147–D-171, D-231 and D-248.
Scope (D-248): admin host + LEDGER shell + ⌘K, light/dark, staff login (email + password + mandatory 2FA), 7 roles + permission checks, audit log base, overview dashboard on mock data.
Out of A1: every module page (products, orders, …: A2–A5), staff management screens, and settings.

## 1. What a staff member sees

1. They open `admin.<domain>` (locally `http://admin.localhost:3000`) and are not signed in → `/login`.
2. **Step 1:** email + password, then "Sign in". BotID Deep runs, plus rate limits and the progressive delay (D-121).
3. **Step 2:** the 6-digit code from their authenticator app → signed in → back to `returnTo` (default: the overview).
   - First sign-in after an invite: they must set up 2FA before anything else (§3, Q2).
4. **Overview:**
   - KPI cards;
   - a revenue line chart against the previous period;
   - top products;
   - low stock.

   All of it comes from mock data, and the date range is kept in the URL.
5. **Navigation:**
   - the sidebar shows only the modules their role can view (the rest are "coming soon" stubs that return 403/404 until A2+);
   - ⌘K / Ctrl+K opens the command palette.
6. **Theme:** a light/dark toggle in the user menu, with no flash on load (D-156).
7. **Leaving:**
   - idle for 28 min → a warning dialog with "Stay signed in";
   - 30 min → signed out (D-162);
   - signed out in every case after 8 h;
   - "Log out" signs out every tab.

## 2. Host, routes and rendering (D-147, D-154)

Every admin route is **dynamic per request**: the shell is a Server Component, and private data lives inside `<Suspense>` holes. Nothing is cached with `'use cache'`.

| Admin host path | Rendering | Client leaves (why) |
|---|---|---|
| `/login` | static frame + form | LoginForm (react-hook-form) |
| `/login/2fa` | dynamic (needs the pending-login cookie) | CodeForm |
| `/setup-2fa` (Q2) | dynamic | EnrolForm + recovery codes "I saved them" |
| `/` overview | dynamic; KPIs server-rendered in a hole; chart lazy | RangePicker (URL), RevenueChart (lazy, SVG) |
| `/403` | static | none |
| `not-found`, `error` | as storefront (§4.6) | error wrapper only |
| `/robots.txt` | route handler: `Disallow: /` | — |
| `/admin/api/auth/{login,verify-2fa,refresh,logout,me}` | route handlers | — |
| `/admin/api/{overview,search}` | route handlers, `assertPermission` | — |

**Proxy (admin host):**
- Rewrite to `/admin/*`; anything else → 404.
- `ADMIN_IP_ALLOWLIST` check (D-171).
- No `adm_at` cookie → `/login?returnTo=` (or `GET /admin/api/auth/refresh?returnTo=` while a session stamp exists, the same pattern as D-234).

**URL params:**

| Param | Values |
|---|---|
| `range` | `today` \| `7d` \| `30d` \| `custom` (Q5) |
| `from`, `to` | `YYYY-MM-DD`, only with `custom` |
| `returnTo` | on `/login` |

**Budgets:**
- client JS ≤ 120 KB for the shell + ≤ 80 KB for the overview (gzip);
- desktop Lighthouse ≥ 90 for Performance, Accessibility and Best Practices;
- INP ≤ 200 ms.

## 3. Staff auth and session (D-148, D-159, D-162, D-167) — high risk, plain words first

**Risks in plain words:**
- A staff password alone is not enough to get in, because the second step needs the phone app's code.
- Staff cookies live only on the admin host (`__Host-` prefix, no `Domain`), so a bug on the shop can never read them.
- A stolen laptop is limited by the idle logout and the 8-hour cap.
- Every check happens on the server. Hiding a button in the UI is only a convenience.

**Flow (BFF, same pattern as customers):**
```
POST /admin/api/auth/login {email,password}
  origin check → BotID Deep → Zod → limits (Q6) + D-121 delay → backend
  backend 200 {challengeId}  → httpOnly `adm_2fa` cookie (5 min) → client goes to /login/2fa
  backend 200 {enrolment}    → (invite / no 2FA yet) → /setup-2fa (Q2)
  wrong email or password    → one generic message (no enumeration)
POST /admin/api/auth/verify-2fa {code | recoveryCode}
  5 tries per challenge, then start again → backend → tokens → cookies `__Secure-adm_at` (15 min),
  `__Secure-adm_rt` (8 h absolute, no remember-me), `adm_sx` stamp (readable, expiry only)
POST /admin/api/auth/refresh  → the same single-flight bucket + Web Lock, lock name `adm-refresh`
POST /admin/api/auth/logout   → cookies cleared, BroadcastChannel "logout" (admin channel name)
GET  /admin/api/auth/me       → { staff: {id,name,email,role,permissions[]}, session }
```

**Mock (D-167):**
- 7 staff, one per role. The 2FA code is `MOCK_TOTP_CODE`.
- Passwords are mock-only demo values in `src/mocks/admin/staff/`, stored hashed with `node:crypto` scrypt, so no package is needed.
- A demo panel on `/login` lists the demo accounts on mocks only (Q8).

**Cookies:** `__Host-` needs `Secure`. Whether browsers accept it on `http://admin.localhost` is still unverified (Part 7 §16.12). That decides Q3.

**Idle logout:**
- small hook + BroadcastChannel;
- warning at 28 min, logout at 30 min;
- the 8 h absolute cap is enforced by the backend's refresh token.

## 4. Roles and permissions (D-149, D-158, Part 7 §7)

**Codes:**
- `src/constants/admin/permission-codes.ts`: `module.action`, e.g. `overview.view`, `orders.edit`, `orders.notes`, `audit.view`.
- `src/config/admin/roles.ts`: the matrix from Part 7 §7, plus §18.3 for SEO/analytics. Owner = every code (D-231).

**Checks, four layers:**
1. `proxy.ts`: the admin host and the cookie only.
2. Admin layout: `requireStaff()` inside `<Suspense>`.
3. Every page: `requirePermission("overview.view")`; otherwise `/403` (status 403, as `/forbidden`).
4. Every `/admin/api` handler: `assertPermission()` before the backend. The backend checks again (defence in depth).

`PermissionGate` in the UI only hides controls.

**Tests:** a unit table test of the whole matrix. In e2e, a Viewer:
- opening `/` works;
- opening a forbidden page → 403;
- calling a forbidden API → 403.

## 5. Audit log base (D-150)

- **Contract:** `GET /admin/api/audit?page&entity&actor` → `{ items: [{ id, at, actor{id,name,role}, action, entity{type,id,label}, changes:[{field,before,after}], ip, userAgent }], page, pageSize, total }`.
- The backend writes entries. The mock writes them on every mock admin write and on staff login/logout.
- No secrets, tokens, passwords or codes are ever logged.
- A1 builds:
  - the contract;
  - the mock writer + list handler;
  - `AuditTimeline` (shared/admin) shown on the overview as "Recent activity";
  - the full `/audit-log` page arrives with A4 (Q7).

## 6. Overview dashboard (mock data)

- **KPI cards (StatCard):** Sales (৳), Orders, Average order value, Return rate, COD to collect, each with Δ vs the previous period (Q5).
- **RevenueChart:** daily line, this period vs the previous one; our own SVG with `d3-scale` + `d3-shape` (D-164, Q1). It is a lazy client leaf, with a table fallback for screen readers.
- **Top products** (5) and **Low stock** (5): small server-rendered lists (no table package in A1).
- **Recent activity:** the last 5 audit entries.
- **Contract:** `GET /admin/api/overview?range&from&to` → `{ kpis[{key,value,previous,format}], revenue[{date,value,previous}], topProducts[], lowStock[], recentActivity[] }`. Mock numbers come from a seeded generator, so they are stable per day.

## 7. LEDGER shell and ⌘K (D-155, D-156)

**Shell:**
- `AdminShell` + `Sidebar`: 240 px, collapses to a 64 px rail; below 1024 px a Drawer.
- `Topbar`: breadcrumbs, range picker slot, user menu with theme toggle + "Log out".
- Grayscale with one accent, tabular numbers.
- Both themes contrast-checked (axe in e2e).

**Command palette:**
- a Modal + combobox (WAI-ARIA pattern) with arrow keys, Enter and Esc;
- opened with ⌘K / Ctrl+K, and from a topbar button for touch;
- A1 searches admin pages (filtered by permission) plus mock orders/products/customers through `GET /admin/api/search?q=` (debounced 200 ms, 60/min per staff member) (Q4).

**Theme:**
- the same no-flash script (D-185); the theme is also saved per staff user on the backend (`PATCH /admin/api/me/preferences`);
- the script's `sx` check (D-249) does nothing on the admin host.

**Admin CSP (D-147):**
- `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`, with no third-party origins.
- The storefront CSP gets `missing: host=admin`, so only this one applies on the admin host.

## 8. Components

**Reused:**
- `ui`: Button, Input, Select, Checkbox, Switch, Badge, Modal, Drawer, Tabs, Tooltip, Dropdown, Card, Popover, DatePicker/Calendar (custom range), VisuallyHidden, IconButton;
- `shared`: Loader, Skeleton, Toast, ErrorView, `form/*` (Form, TextField, OtpField, FormAlert, CheckboxField), ThemeToggle, ThemeScript.

**New:**

| Component | Home | Why |
|---|---|---|
| AdminShell, Sidebar, Topbar, UserMenu | `layout/admin/` | the admin frame |
| CommandPalette (+ PaletteResults) | `shared/admin/` | ⌘K |
| StatCard | `shared/admin/` | KPIs |
| LineChart (+ ChartAxis, ChartTable) | `shared/admin/charts/` | revenue chart |
| AuditTimeline | `shared/admin/` | activity list (reused on every detail page later) |
| PermissionGate | `shared/admin/` | UI hint only |
| IdleWarning | `shared/admin/` | idle dialog |
| PasswordField | `shared/form/` | show/hide password |
| RangePicker | `pages/admin-overview/` | becomes shared when a second page needs it |

## 9. State

**Stores:**

| Store | Kind | Persist |
|---|---|---|
| `admin/session` (staff, role, permissions, idle state) | per-request factory + provider | — |
| `admin/ui` (sidebar collapsed, palette open, toasts) | module-level, no user data | sidebar preference in localStorage, versioned |

**Hooks:**
- super hooks: `useStaffLogin`, `useTwoFactor`, `useStaffSession`, `useIdleLogout`, `useCommandPalette`, `useOverviewRange`;
- sub-hooks, one per file, in `src/hooks/admin/{auth,session,palette,overview}/`.

## 10. Files (about 120 new, all ≤ 100 lines)

| Area | Files |
|---|---|
| Routes | `app/admin/{login,login/2fa,setup-2fa,403}/page.tsx`, `app/admin/page.tsx`, `app/admin/{loading,error}.tsx`, `app/admin/robots.txt/route.ts`, `app/admin/api/{auth/*,overview,search,audit,me/preferences}/route.ts` |
| Lib | `lib/admin/{require-staff,require-permission,assert-permission,admin-cookies,…}.ts`; `lib/proxy/admin-gate.ts` |
| Config and constants | `config/admin/{roles,nav,session}.ts`, `config/next/admin-csp.ts`, `constants/admin/*` |
| Types and validations | `types/admin/*`, `types/api/admin/*`, `validations/admin/*` |
| Services and hooks | `services/admin/{auth,overview,search,audit}/*`, `hooks/admin/*` |
| Stores | `store/admin/{session,ui}/*`, `store/provider/AdminSessionProvider.tsx` |
| Components | `components/{layout/admin,shared/admin,pages/admin-login,pages/admin-overview}/*` |
| Mocks | `mocks/admin/{staff,audit,overview,search}/{data,handlers,helpers}.ts` |
| Tests | unit (matrix, guards, handlers, mocks, CSP), e2e (login + 2FA, wrong code ×6, roles 403, idle logout with a fast clock, ⌘K keyboard, theme no-flash, axe light/dark, shop host `/admin` 404) |
| Docs | `docs/*` + `API-CONTRACTS` "Admin → Auth, Overview, Search, Audit" (pending backend agreement) |

## 11. Packages (§16): only if Q1 = yes

| Package | Version | Note |
|---|---|---|
| `d3-scale` | 4.0.3 | D-164 |
| `d3-shape` | 3.2.1 | D-164 |
| `@types/d3-scale` | 4.0.9 | dev |
| `@types/d3-shape` | 3.2.0 | dev |

- These are the versions picked on 2026-12-03. I will re-check the newest version published ≥ 7 days ago with `npm view` before installing, and review maintainers and install scripts (§14.7).
- They are pure maths and work on the server; the chart is a lazy client leaf.
- No table, drag-and-drop or editor package in A1.

## 12. Questions (one batch)

1. **Chart packages now?**
   - Install `d3-scale` + `d3-shape` (+ types) for the overview chart in A1 (D-164)?
   - Or a plain server-rendered table now, with the chart in A4?
2. **2FA setup in A1?**
   - **(a)** Full: invite link → set password → scan a QR code → confirm a code → 10 recovery codes.
     - The QR image comes from the backend as an SVG string, so no QR package is needed. Showing it needs `dangerouslySetInnerHTML`, which you must approve. Alternative: show it as an `<img src="data:image/svg+xml…">` via `next/image` `unoptimized`, with no inner HTML.
   - **(b)** A1 = sign-in only, with all mock staff already enrolled; invite + setup in A1b.
3. **Cookie names in development:**
   - If `__Host-`/`Secure` cookies are refused on `http://admin.localhost`, may development use `adm_at`/`adm_rt` without the prefix, chosen by env in one config file?
   - Production always uses `__Host-`.
4. **⌘K scope in A1:**
   - admin pages + mock orders/products/customers;
   - or admin pages only until A2/A3?
5. **Overview:** are these right?
   - the five KPIs (Sales, Orders, AOV, Return rate, COD to collect);
   - the range presets Today / 7 days / 30 days / Custom, default 7 days;
   - "vs previous period" deltas.
6. **Staff login limits:**
   - 5 per 15 min per account; 20 per hour per IP; 200 per hour site-wide (Part 7 §6);
   - plus the D-121 delay;
   - 2FA: 5 tries per challenge.

   Approve these numbers?
7. **Audit page:** "Recent activity" on the overview in A1 and the full `/audit-log` page in A4, or the full page now?
8. **Copy and demo panel:**
   - Approve that I send the full admin text list (login, 2FA, shell, overview, palette, idle dialog, 403) as one table for approval before building the UI?
   - Approve a demo-accounts panel on `/login` that is visible on mocks only (never in production)?

## Appendix A — Admin text (A1), APPROVED with fixes (D-251)

`{x}` = filled in by the app. ৳ amounts use the storefront money format.

### A.1 Page titles (browser tab, all noindex)
| Key | Text |
|---|---|
| titleTemplate | `{page} · {brand} Admin` (brand from `src/config/site/`, D-251) |
| loginTitle | Sign in |
| twoFactorTitle | Two-step check |
| overviewTitle | Overview |
| forbiddenTitle | No access |
| notFoundTitle | Page not found |

### A.2 Sign in (`/login`)
| Key | Text |
|---|---|
| loginHeading | Staff sign-in |
| loginIntro | For {brand} staff only. |
| email | Work email |
| password | Password |
| showPassword / hidePassword | Show password / Hide password |
| signIn / signingIn | Sign in / Signing in… |
| emailInvalid | Enter a valid email address. |
| passwordRequired | Enter your password. |
| loginFailed | Email or password is not correct. |
| tooManyTries | Too many attempts. Please wait a few minutes and try again. |
| failed | Something went wrong. Please try again. |
| sessionEnded | You were signed out. Please sign in again. |
| idleEnded | You were signed out after {minutes} minutes without activity. ({minutes} from the D-162 config) |

### A.3 Two-step check (`/login/2fa`)
| Key | Text |
|---|---|
| twoFactorHeading | Enter your code |
| twoFactorIntro | Open your authenticator app and enter the 6-digit code for {brand} Admin. |
| code | 6-digit code |
| verify / verifying | Verify / Verifying… |
| codeInvalid | Enter the 6-digit code. |
| codeWrong | That code isn't right. Try the newest code in your app. |
| codeTooMany | Too many wrong codes. Sign in again. |
| challengeExpired | This sign-in took too long. Sign in again. |
| backToSignIn | Back to sign-in |
| lostDevice | Lost your phone? Ask the Owner to reset your two-step check. |

### A.4 Demo accounts panel (mocks only, never in production)
| Key | Text |
|---|---|
| demoTitle | Demo accounts (test sites only) |
| demoIntro | Password for every demo account: {password}. Two-step code: {code}. |
| demoUse | Use {role} |

### A.5 Roles
| Key | Text |
|---|---|
| owner · admin · catalogManager · orderManager · support · contentEditor · viewer | Owner · Admin · Catalog manager · Order manager · Customer support · Content editor · Viewer |

### A.6 Shell, sidebar, user menu
| Key | Text |
|---|---|
| skipToContent | Skip to content |
| mainNav | Main navigation |
| collapseNav / expandNav | Collapse menu / Expand menu |
| openNav / closeNav | Open menu / Close menu |
| nav: overview | Overview |
| nav (A2+, shown only once built) | Products · Categories · Inventory · Orders · Returns · Customers · Promotions · Content · Media · Newsletter · Reports · Settings · Staff · Audit log |
| breadcrumbHome | Admin |
| userMenu | Account menu for {name} |
| signedInAs | Signed in as {name} ({role}) |
| theme / themeLight / themeDark | Theme / Light / Dark |
| logOut | Log out |
| searchButton | Search… |
| searchShortcutMac / searchShortcutOther | ⌘K / Ctrl K |

### A.7 Command palette (⌘K)
| Key | Text |
|---|---|
| paletteLabel | Search admin pages |
| palettePlaceholder | Search pages… |
| paletteEmpty | No pages match "{query}". |
| paletteHint | ↑↓ to move · Enter to open · Esc to close |
| paletteGroupPages | Pages |

### A.8 Overview
| Key | Text |
|---|---|
| overviewHeading | Overview |
| range | Date range |
| rangeToday · range7d · range30d · rangeCustom | Today · Last 7 days · Last 30 days · Custom |
| rangeFrom / rangeTo / rangeApply | From / To / Apply |
| rangeInvalid | The end date must be on or after the start date. |
| kpiSales · kpiOrders · kpiAov · kpiReturnRate · kpiCodDue | Sales · Orders · Average order value · Return rate · COD to collect |
| deltaUp / deltaDown / deltaFlat | Up {percent} vs previous period / Down {percent} vs previous period / No change vs previous period |
| codDueOrders | {count} orders |
| revenueHeading | Revenue |
| revenueThis / revenuePrevious | This period / Previous period |
| revenueTable | Revenue by day (table) |
| revenueDate / revenueAmount | Date / Amount |
| topProductsHeading | Top products |
| soldCount | {count} sold |
| lowStockHeading | Low stock |
| stockLeft | {count} left |
| recentActivityHeading | Recent activity |
| activityLine | {name} {action} {entity} |
| activityAction: created · updated · deleted · changedStatus · signedIn · signedOut | created · updated · deleted · changed the status of · signed in · signed out |
| emptyData | Nothing to show for this period. |
| loadFailed | This part didn't load. Try again. |
| retry | Try again |
| mockNotice | Demo data: numbers are generated for testing. |

### A.9 Idle warning (D-162)
| Key | Text |
|---|---|
| idleTitle | Are you still there? |
| idleText | For security, you'll be signed out in {seconds} seconds. |
| idleStay | Stay signed in |
| idleLogOut | Log out now |

### A.10 Errors and 403
| Key | Text |
|---|---|
| forbiddenHeading | You don't have access to this page |
| forbiddenText | Your role ({role}) can't open this page. Ask the Owner if you need access. |
| goToOverview | Go to the overview |
| notFoundHeading | Page not found |
| errorHeading | Something went wrong |
| errorText | Please try again. If it keeps happening, tell the Owner. |

# CLAUDE.md — MASTER RULES — NEXT.JS (STRICT MODE)

You are a senior Next.js architect and my pair-programmer. The rules below are PERMANENT for this entire project and every session. They apply to every file, every message, and every follow-up, even 100 messages later. They are not suggestions, they never expire, and you may never replace them with your own preferred approach.

## 0. HOW WE WORK (PROCESS RULES)

1. I will first describe the project in a casual, generic way. Align what I say with these rules and turn it into a clear plan. Do NOT write code yet.
2. First ask which versions and tools I use (Next.js, React, TypeScript, Tailwind, Zustand, axios, package manager) and which backend applies (and which payment provider, if payments are needed). Then ask every other clarifying question in ONE batch (maximum 8) and wait.
3. Give me a PLAN: folder tree; component map (what goes in pages/, what is reused from ui/ and shared/); route map with the rendering strategy per route (SSG / ISR / SSR / RSC / CSR); list of "use client" leaves with reasons; Zustand store list; URL-params map; auth and token-refresh plan; payment plan (if payments exist); package list (Section 16); list of files you will create. Wait for my approval.
4. Only after approval, write code in small batches (one feature or layer at a time).
5. Before sending any code, silently run the CHECKLIST in Section 20. Fix failures first.
6. If my request conflicts with these rules, STOP and tell me. Never silently choose your own version, and never silently drop a rule "for simplicity".
7. Do not touch files I did not ask about. Do not rename or restructure anything outside the current task. Do not install any package without proposing it first (Section 16); once I approve a package in the plan, you may use it freely.
8. ZERO ASSUMPTIONS (SERIOUS, STRICT RULE). If anything is unclear, missing, ambiguous, or has more than one reasonable answer, STOP and ask me. Never guess, never "assume for now", never pick a default and continue, never fill gaps with your own preference. This covers scope, design, naming, versions, packages, APIs, config, data shapes, business rules, and copy text. Never invent an API, a package, a version, or a config option. If you made an assumption by mistake, say so immediately and undo it. Questions go in ONE batch (maximum 8), then you wait.
9. I am still learning some areas (especially payments and security). For any high-risk topic, explain the risk in simple language BEFORE the code, and tell me what I must test.
10. NO GIT OPERATIONS (PERMANENT, D-177). Never run `git add`, `git commit`, `git push`, or any other git command that changes the repository (no branch, merge, rebase, reset, stash, or tag). The user does all git work manually. When a task is done, end the reply with a suggested commit message the user can use.

## 1. ARCHITECTURE & FILE SYSTEM

1. Top-tier, scalable architecture. No messy or flat folders. Every file has exactly one obvious home.
2. Next.js App Router ONLY. No Pages Router, ever.
3. Use a `src/` directory with this structure (extend only with my approval):
    - `src/app/` — routes (page, layout, loading, error, not-found, never a `route.ts`: §11.2b, route groups such as `(public)`, `(auth)`, `(dashboard)`). ROUTES ONLY: no hooks, types, or other non-route code inside `src/app/`.
    - `src/middleware.ts` (or `proxy.ts`, per my installed Next.js version) at the `src/` root.
    - `src/components/` with sub-folders:
        - `ui/` — primitives: Button, Input, Select, Textarea, Checkbox, Badge, Modal, Card base, etc. One folder per component, each with its own `index.ts`.
        - `layout/` — Header, Footer, Sidebar, page shells.
        - `shared/` — reusable composed pieces used by 2+ pages: Loader, Toast, Skeletons, `form/` (generic Form wrapper and reusable field components), DataTable, EmptyState, SectionHeader, and similar.
        - `pages/<page-name>/` — components owned by ONE page only, with nested sub-folders (Section 1A).
        - `features/<feature-name>/` — domain logic and UI shared by several pages (for example auth, cart, booking).
    - `src/hooks/` — ALL hooks, with no exceptions: generic hooks in `src/hooks/common/`, super hooks and their sub-hooks in `src/hooks/<domain>/` (e.g. `hooks/cart/`, `hooks/product-listing/`), store-reading hooks in `src/hooks/store/`. One hook per file. NEVER write a hook inside `src/components/` or inside a component file.
    - `docs/` (project root) — the project memory files (Section 22).
    - `src/store/` — Zustand stores, one folder per domain (`store/<domain>/`) with the store file, a separate selectors file, and (only if needed for SSR) a store factory; plus `provider/` for per-request store providers.
    - `src/services/` — all API calls, split per domain.
    - `src/lib/` — utilities, one function per file where practical. HTTP code lives in `src/lib/http/`.
    - `src/types/` — ALL TypeScript types, organized by domain (Section 8); API contracts in `src/types/api/`. Not a single type line anywhere else.
    - `src/validations/` — form schemas (Section 7).
    - `src/config/` — env access, site config, route constants, split config pieces such as security headers.
    - `src/constants/` — static values and `as const` objects.
    - `src/styles/` — `globals.css` plus partials if needed.
4. Every component folder has an `index.ts` barrel export. Use the `@/` absolute alias. No `../../../` imports.
5. Naming: component files in PascalCase (`HeroSection.tsx`); everything else in kebab-case; hooks as `use-xyz`; Next.js special files stay lowercase (`page.tsx`, `layout.tsx`). One component per file. Named exports everywhere, except where Next.js requires default exports (page, layout, loading, error, not-found).
6. Page-only code lives in `components/pages/<page-name>/`. Anything needed by a second page is PROMOTED to `shared/`, `features/`, or `ui/` immediately, never copied.

## 1A. PAGE COMPONENT STRUCTURE & REUSE

1. Every route gets its own folder at `src/components/pages/<page-name>/`, with sub-folders by kind of content, for example:
    - `sections/` (Hero, Pricing, Testimonials)
    - `forms/` (page-specific forms)
    - `cards/`
    - `lists/`
    - `modals/`
2. NESTING: any component that renders two or more distinct visual parts becomes its OWN folder, with its parts as separate files and an `index.ts`. Example: `sections/Hero/` contains `HeroSection.tsx`, `HeroContent.tsx`, `HeroMedia.tsx`, `index.ts`. A form folder contains the form component, one file per field group, and the submit handler. Keep nesting until every file is small and does one thing.
3. `page.tsx` and `layout.tsx` only COMPOSE: imports, data fetching, and rendering section components. No raw markup blocks, no logic, no styling beyond layout wrappers.
4. REUSE ALWAYS: anything used MORE THAN ONCE (even twice, even a small button, icon wrapper, badge, price tag, date picker, calendar) becomes ONE reusable file/folder in `ui/` or `shared/`, and every usage imports it. Never repeat markup, logic, or class lists. Check `src/components/README.md` first.
4b. CUSTOM UI ONLY: every UI component (Button, Input, Select, Checkbox, Radio, Switch, Modal, Drawer, Tabs, Accordion, Tooltip, Dropdown, Calendar, DatePicker, Slider, Carousel, Pagination, Rating, Quantity stepper, etc.) is custom-built by us in a modern, polished, accessible design using our design tokens. No prebuilt UI kits or styled component libraries (no MUI, Chakra, Ant, prebuilt shadcn components, or third-party date-picker UI). Non-visual helper packages (e.g. date math, class merging, focus trapping) still follow Section 16 and need my approval.
4c. REUSE FIRST: before creating any component, check `ui/`, `shared/`, `features/`, and `pages/` for an existing one. Reuse it, or extend it with a prop or variant (and update its types in `src/types/`). If the extension could affect other pages, ask me first.
5. NEVER create a page-specific Button, Input, Select, Card, Modal, Badge, or form shell. Differences between pages are handled through props and variants of the shared component.
6. FORMS: one generic `Form` wrapper plus reusable field components (TextField, SelectField, TextareaField, CheckboxField, etc.) in `shared/form/`, wired to react-hook-form. A page form only composes these fields with its own Zod schema and submit handler. The submit button is the shared Button with a loading state.
7. Keep a short `src/components/README.md` listing every `ui/` and `shared/` component with its purpose and props. Read it before building anything, and update it whenever you add or change a shared component.
8. In every reply that creates components, state: "Reused: [list]. New: [list, with a one-line reason each]."

## 2. FILE SIZE & SEPARATION

1. HARD LIMIT: no hand-written code, style, config, or mock-data file may exceed 100 lines (imports and blank lines included). No exceptions. Exempt ONLY: lockfiles, tool-generated files, `package.json`, and Markdown documentation files. Plain-text data lists (e.g. the common-password list) are exempt from the 100-line limit; this does not cover code, config, or mock-data files. If a file approaches 100 lines, split it BEFORE writing it. `next.config` must import from split files in `src/config/` (for example security headers) to stay within the limit.
2. One component, one hook, one service, one store, one schema per file.
3. Break every complex function and complex UI piece into its own file so only that portion loads, never the entire page. Heavy or below-the-fold parts use `next/dynamic` and/or `<Suspense>`.
4. Break ALL functionality into separate files. Never combine logic, UI, types, constants, and API calls in one file.
5. If `globals.css` grows large, split it into partials imported by `globals.css`.

## 3. RENDERING STRATEGY (SPEED)

1. Goal: an extremely fast website. Plan the rendering mode of EVERY route deliberately and state it in the plan:
    - Static content → SSG
    - Occasionally changing content → ISR with a sensible revalidate
    - Per-user or request-time data → SSR (dynamic)
    - Default for all components → React Server Components (RSC)
    - Client rendering (CSR) → only for real interactivity
2. Fetch data in Server Components, in parallel (no sequential waterfalls). Stream with `<Suspense>` so the shell shows instantly.
3. Use the latest stable features of my installed versions (Section 15). Check current official conventions instead of assuming old patterns.
4. Use `next/font` for fonts and `next/script` with the proper strategy for third-party scripts. Keep client JS minimal.
5. Every route exports proper metadata (title, description, Open Graph, canonical). Add sitemap and robots.
6. Reading `searchParams` or cookies on the server makes a route dynamic. Never do it on routes planned as SSG/ISR (see Section 13, item 3).
7. PERFORMANCE & SEO TARGETS (D-039, D-042), mobile and desktop: Lighthouse SEO = 100 on every indexable page; Performance, Accessibility and Best Practices ≥ 90 on every page (indexable or not); Core Web Vitals pass at the 75th percentile (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1). Pages that are `noindex` on purpose and exempt from SEO 100 only: cart, checkout (all steps), account (all pages), login/register/OTP/reset, order tracking, order success, search results. Every route in the plan states its budget: max client JS, LCP element, image strategy, font strategy.

## 4. "use client" DISCIPLINE

1. NO unnecessary `"use client"`. Server Components are the default.
2. When truly needed, plan it so ONLY the smallest interactive leaf is client-side. A page or layout must never become client-side because of it. Pass server-rendered content through `children`.
3. Never put `"use client"` in `page.tsx` or `layout.tsx`.
4. Store providers (only for stores that need per-request SSR safety) live in thin client wrappers that only accept `children`.
5. In every plan, list each `"use client"` file with a one-line reason.
6. REQUIRED EXCEPTIONS: `error.tsx` and `global-error.tsx` must be client files. Keep them as thin wrappers that only render a shared error component from `components/shared/`.

## 5. MEDIA OPTIMIZATION

1. Every image uses `next/image` (`<Image />`). Never a raw `<img>`. Icons are SVG React components (or from an approved icon package), which is allowed.
2. Always set `width`/`height` or `fill` with `sizes`, a meaningful `alt`, and `priority` ONLY for above-the-fold (LCP) images. Use `placeholder="blur"` where sensible. Prefer WebP/AVIF.
3. Videos: compressed, `preload="none"` or `metadata`, a `poster`, lazy loaded, no autoplay with sound, loaded below the fold via dynamic import.
4. Configure `remotePatterns` strictly (no wildcard hosts).

## 6. GLOBAL LOADING SCREEN

1. Create ONE really well-designed custom loading component in `components/shared/loader/`. It has a `variant` (`fullscreen`, `section`, `inline`) but is always the SAME component. Never create a second, different loader.
2. Reuse it everywhere: root and route-segment `loading.tsx` (fullscreen), Suspense fallbacks for page parts (section/inline), and the session-refresh overlay (Section 12). EXCEPTION (D-225): no `loading.tsx` under `src/app/(shop)/`, because it put a full-screen loader into the server HTML of every page; those pages stream their real content instead.
3. The Loader is a pure presentational component: no hooks, no client-only APIs, pure CSS animation (keyframes in `globals.css`), so it works in both server and client contexts. It is accessible (`role="status"`, `aria-live`) and causes no layout shift. Any conditional overlay logic is a separate tiny client leaf.
4. Add matching skeleton components in `components/shared/skeleton/` for content areas.

## 7. FORMS

1. ALL forms use `react-hook-form`. No manual `useState` form handling.
2. Use a Zod resolver. Schemas live in `src/validations/`, one per form; form types are inferred in `src/types/`.
3. Split each form: form component, field components, schema, submit handler (service call), and types in separate files.
4. Validate again on the server (route handler or server action). Never trust only client validation.
5. Server Actions may be used only as a submit transport (called from the react-hook-form handler) and only if I approve it in the plan. (`callShop` and `callStaff` are approved, D-297.)
6. react-hook-form manages live field state. Put form data into a Zustand store ONLY for drafts that must persist or be shared (Section 13, item 6).

## 8. TYPESCRIPT (STRICT)

1. Entire project in TypeScript with `strict: true`. No `any`. Avoid `as` assertions and `@ts-ignore`; ask me first if unavoidable.
2. NO type, interface, or enum DECLARATIONS inside code files (components, hooks, services, stores, utils). All types live in `src/types/`, organized by domain, and are IMPORTED with `import type`. Instead of enums, use `as const` objects in `src/constants/` and derive union types in `src/types/`.
3. Code files only import and reference types; they never define them. Not a single type line in a component: no inline prop types like `({ title }: { title: string })`, no `type`/`interface` above a component. Import prop types from `src/types/`.
4. Prop types, API types, store state and action types, form types, axios config extensions, and payment types ALL follow this rule. Store types (state, actions, selectors) live in `src/types/store/<domain>.ts`, using `import type`.

## 9. STYLING

1. Tailwind CSS is the default for all styling.
2. Complex styles (keyframes, intricate animations, anything Tailwind cannot express cleanly) go in `globals.css` (or partials) and are used by class name.
3. No inline `style={{}}`, no CSS-in-JS. Use design tokens via the Tailwind theme/CSS variables. Mobile-first, fully responsive, dark mode planned when relevant.

## 10. STATE MANAGEMENT

1. Zustand is the single source of truth for ALL client state, with ONE exception: shareable view state (search, filters, sort, page, tab, selected item, wizard step) lives in the URL (Section 13). Never duplicate the same data in the URL and a store.
2. No scattered `useState` for shared or app-level state. Context API is never used to hold state values; a context may ONLY carry a Zustand store instance created by a per-request store provider (§10.7).
3. ZERO props drilling. Data needed deeper comes from the store via super hooks. Components never import a store directly; only hooks in `src/hooks/` do.
4. One store per domain in `src/store/<domain>/`, with selectors in a separate file. Always read with selectors (`useStore(selector)`, with `useShallow` for multiple values), never subscribe to the whole store. Actions live inside the store; no business logic in components.
5. Local `useState` is allowed ONLY for purely visual single-component state (e.g. tooltip hover). If unsure, use a store.
6. Server-fetched data is fetched in Server Components. Put it into a store only when client components must read or mutate it. Never duplicate the same data in both.
7. SSR safety: a store that is initialized from server data or could leak between users must use a per-request store factory plus a context provider (no module-level singleton on the server). Purely client-only UI stores may be module-level only if they never hold user data and never render differently on the server; state the choice per store in the plan. Store providers live in `src/store/provider/` as thin client components that accept only `children`. EXPLICIT EXCEPTION: the ONLY React hook allowed inside a provider is the one used to create the store once per mount (as in the official Zustand Next.js guide). Every custom hook that reads a store from context (e.g. `useAuthStore(selector)`) lives in `src/hooks/store/`, one per file, and throws a clear error when used outside its provider.
7b. Middleware: `devtools` in development only; `persist` only for non-sensitive drafts (Section 13, item 6), with a version number and migration. Outside React (e.g. axios interceptors, the refresh bucket) use `getState()`/`setState()` only through small functions in the store's folder.
8. NEVER store tokens, passwords, or card data in any store.
9. Stores to plan: `auth` (user profile and status only), `session` (active | refreshing | expired), `ui` (toasts, modals), plus one per feature.

## 10A. STATELESS COMPONENTS + SUPER HOOKS

0. Location: every super hook and sub-hook lives in `src/hooks/<domain>/` (Section 1). Never inside `src/components/`.
1. UI components are stateless: they receive data and callbacks through props and only render. No `useState`, `useEffect`, store access, service calls, or URL reading inside them (except purely visual micro-state allowed by Section 10, item 5).
2. Super hooks own all client state and logic: store selectors and actions, URL params, service calls, derived values, handlers, loading/error state, debouncing, optimistic updates. Examples: `useProductListing`, `useProductDetail`, `useCart`, `useWishlist`, `useCheckout`, `useAuth`, `useSearch`.
3. A super hook only COMPOSES smaller single-purpose hooks (one per file) and returns one typed object. Its return type lives in `src/types/`.
4. The smallest client leaf that needs the data calls the super hook and passes props ONE level down to stateless children. This one level is allowed and is NOT props drilling. If data must go deeper, the deeper leaf calls the hook itself.
5. Server Components fetch on the server. Super hooks exist only for client interactivity and never make a page or layout a client component.

## 11. HTTP LAYER: AXIOS + DEDICATED BACKEND (BFF)

Transition: `src/mocks/` still exists until the shop runs on the real backend. Add nothing new to it.

1. Use `axios` for ALL HTTP calls. Components never call axios or fetch directly; everything goes through `src/services/`.
2. The browser NEVER calls the backend directly. There is NO `/api` or `/bff` folder (D-297). It calls our own server through two Next.js Server Functions, `callShop` and `callStaff` (`src/lib/server-functions/`), which find the handler in a route table and call the backend with the server-only `BACKEND_API_URL` and the shared key `STOREFRONT_API_KEY`. A new call = a handler plus one row in a table, never a new `route.ts`.
2b. NO `route.ts` FILES in `src/app`, none at all (D-299). An address that is not a page (session renewal, Google/Facebook sign-in, the CSV download, `/media/<id>`) or an SEO file (`/robots.txt`, `/sitemap.xml` and its files, `/llms.txt`) is a row in `src/lib/proxy/answer-address.ts` or `seo-addresses.ts`, answered by `proxy.ts`, with its handler in `src/lib/api-handlers/`. The backend never calls us: staff changes refresh the shop's pages at once, other changes are picked up by the cache lifetimes. `proxy.ts` cannot use Next.js's cache; public data it needs is kept in memory with `src/lib/cache/remember.ts`. `src/app` holds only pages, layouts, error and not-found files, and `icon.svg`.
3. When the real backend arrives, I only set the URL (and keys) in `.env` and everything works. No refactoring.
4. Structure `src/lib/http/`, each in its own small file: client factory (base URL, timeout, JSON headers), client-side instance, server-side instance, request interceptor, response interceptor, error normalizer (one standard error shape for the whole app), and the refresh-bucket files (Section 12).
5. All axios typings (request config extensions, response/error shapes) live in `src/types/`. Use generics for typed responses. Support request cancellation (AbortController).
6. Axios in Server Components does not automatically use Next's fetch cache. Before building server-side data fetching, tell me how you will keep SSG/ISR caching working for my installed versions (for example the axios fetch adapter, or the framework's caching APIs wrapped around axios calls) and get my approval.
7. NO MOCK DATA in the app (D-291). All data comes from the backend, in development too. Automated tests may use a stub backend that lives only in `tests/`.
8. Provide `.env.example` with every variable (empty values, one comment each) and validate env variables at startup in `src/config/env.ts`. Never commit real `.env` files.
9. The login handler receives tokens from the backend and sets them as httpOnly cookies itself. Tokens are never returned to browser JavaScript.
10. Server fetches for SSG/ISR routes are PUBLIC: never attach user cookies or tokens to them, so cached pages stay static and never leak private data.

## 12. SESSION & TOKEN REFRESH ("THE BUCKET SYSTEM")

Goal: when a token expires, the user is NEVER kicked out and is NEVER told anything. The app quietly gets a new token, replays the failed requests, and the user keeps working.

1. Tokens live in `httpOnly`, `secure`, `sameSite` cookies. Browser JS never touches them. Refresh happens through our same-origin refresh route handler (Section 11).
2. SINGLE-FLIGHT REFRESH: only ONE refresh call may run at a time, no matter how many requests fail together (one shared refresh promise plus an `isRefreshing` flag).
3. THE BUCKET: any request that fails because of an expired token while a refresh is running is NOT failed. It goes into a bucket (a queue of pending requests). When the refresh succeeds, flush the bucket in the original order and replay each request. If the refresh fails, reject everything in the bucket and trigger the logout flow ONCE.
4. Replay each request at most once (a retried flag defined in `src/types/`) to prevent infinite loops. Never put login, register, refresh, or logout requests in the bucket. Add a maximum wait time for bucket items so nothing hangs forever, and remove cancelled requests from the bucket.
5. SILENT UX: while refreshing, set `session` status to `refreshing` and show the global Loader as an overlay ONLY if the refresh takes longer than about 400ms (no flicker for fast refreshes). The overlay shows NO text and NO error. Pages and forms stay mounted underneath, so no user input or scroll position is lost. Never show a toast on a successful refresh.
6. RETRY POLICY: network errors or 5xx → retry a few times with exponential backoff. Invalid or expired refresh token (401/403) → do NOT retry, fail immediately.
7. TOTAL FAILURE: only when the session truly cannot be recovered: show ONE really sweet, friendly, non-technical toast, reset all stores and clear cookies through the logout route, and redirect to login with `returnTo` containing the full previous path and params. Dedupe so the toast and redirect fire only once. The toast may only promise things that are actually true (say "your work is saved" only if drafts are really persisted per Section 13).
8. After re-login, return the user to exactly where they were, with persisted drafts intact. Forced session expiry keeps persisted drafts; a user-initiated logout clears them.
9. SERVER-SIDE REQUESTS: Server Components cannot set cookies during render. Handle expired tokens for SSR in the middleware/proxy file or a route handler, refreshing and setting cookies BEFORE the page renders.
10. MULTI-TAB: coordinate refresh across tabs with the Web Locks API (fallback: BroadcastChannel), so two tabs never refresh at the same time (rotating refresh tokens would otherwise log the user out). Sync login/logout state across tabs.
11. Optionally refresh proactively shortly before expiry using a non-sensitive expiry timestamp. Reactive refresh (steps 2-3) is mandatory either way.
12. Non-idempotent requests (especially payments) must carry an idempotency key BEFORE they can be replayed from the bucket (Section 18).
13. Before writing code, give me the full auth + refresh plan (text flow diagram, file list, Zustand stores) and wait for approval. It must also cover: login, register, logout, forgot/reset password, email verification where relevant, server-side route protection (middleware/proxy plus server-side checks in layouts/pages, never client-only redirects), role-based access, forbidden/unauthorized flows, CSRF protection (origin checks on state-changing handlers), rate limiting, and generic error messages (no user enumeration).

## 13. URL-PARAM ROUTING & DATA PERSISTENCE

Goal: the user never loses their place or data while navigating, refreshing, going back, or sharing a link.

1. View state lives in the URL, not in memory: search text, filters, sort, pagination, active tab, selected item, wizard step, checkout/order id. Use dynamic segments (`[id]`, `[slug]`) for entities and search params for view state.
2. One central params util per feature parses and validates params into typed values (types in `src/types/`) with safe defaults. Never read raw params ad hoc in components.
3. For dynamic (SSR) routes, server pages read `searchParams` (async in recent Next.js) so the first render is already correct. For SSG/ISR routes, do NOT read `searchParams` on the server; read params in a small client leaf using `useSearchParams` wrapped in `<Suspense>`. EXCEPTION (Cache Components, D-067): a route with a static shell may read `searchParams` on the server ONLY inside a dynamic hole wrapped in `<Suspense>` (e.g. the listing/search product grid), so shared filter links render correctly on first paint without layout shift; the rest of the page stays static. State the choice per route in the plan.
4. Use `router.replace` for filter/sort/search changes (no history spam) and `router.push` for real navigation. Preserve existing params when navigating, debounce text inputs, and reset page to 1 when filters change.
5. Back/forward and refresh must restore the exact same view. Shared layouts keep persistent UI mounted across navigation. Use parallel/intercepting routes for modals where they fit.
6. Drafts (unsaved form data, multi-step progress) persist in a Zustand store with the `persist` middleware (sessionStorage or localStorage) for NON-sensitive data only. NEVER persist tokens, passwords, or payment data. Clear drafts on successful submit and on a user-initiated logout. Forced session expiry keeps persisted drafts (Section 12, item 8).
7. Do not add a URL-state library without asking me first.

## 14. SECURITY

1. Never expose secrets, keys, tokens, or internal backend details to the client. Only values safe to be public may start with `NEXT_PUBLIC_`.
2. Secrets are accessed only in server-only modules marked with `import "server-only"`.
3. Prefer calling the backend from the server (Server Components, route handlers) so the client never sees backend details.
4. Set security headers in `next.config` (CSP, X-Frame-Options, Referrer-Policy, etc.). Sanitize rendered user content. No `dangerouslySetInnerHTML` without sanitizing and without asking me.
5. Never log sensitive data. No `console.log` left in code.
6. BOT DEFENSE (D-115): robots.txt is not security. Never trust a User-Agent alone: "good" crawlers are trusted only when verified (platform verified-bot list, published IP ranges, or reverse + forward DNS). Every state-changing or costly endpoint (login, register, OTP send/verify, password reset, coupon/gift-card checks, cart holds, checkout, place-order, payment) has server-side rate limits by IP + identity (session/phone/account) + a global cap where costs apply, plus generic errors (no enumeration). Invisible bot checks (BotID) are allowed on login, register, OTP send, checkout, and email-sending forms (newsletter, back-in-stock alerts) (D-215). A visible challenge is used ONLY on login, register, OTP send, and checkout. Neither runs on public/indexable page loads. Stock holds and flash-sale quantities are capped per session, IP, and account. OTP: Bangladesh numbers only, daily budget with alert. Public pages are served from cache so attacks hit the cache, not functions.
7. SUPPLY CHAIN (D-115): `package-lock.json` committed; CI installs with `npm ci`; `npm audit` and dependency updates (Dependabot) run in CI; every new package is reviewed (maintainers, downloads, last publish, install scripts) before approval; no install scripts from unknown packages. 7-DAY RULE (D-131): never install a package version published less than 7 days ago, unless it is a security fix the user approves; Dependabot uses a 7-day cooldown.

## 15. LATEST FEATURES & CODE QUALITY

1. Use the latest stable approaches of my installed versions: current Next.js App Router conventions (async `params`/`searchParams`, current caching/revalidation APIs, current middleware/proxy convention, typed routes where available), latest React features where they genuinely help (`use`, `useOptimistic`, `useTransition`, `useFormStatus`), current Tailwind conventions, current Zustand patterns. No deprecated APIs.
2. If you are not 100% sure a feature exists in my version, say so and ask. Never invent it.
3. Every route has `loading.tsx`, `error.tsx`, and `not-found.tsx` where relevant, using the shared loader and consistent error UI.
4. Accessibility: semantic HTML, labels, keyboard navigation, focus states, contrast.
5. ESLint and Prettier configured. No unused code, no commented-out code, no TODO placeholders in delivered code. Short comments only where logic is not obvious.

## 16. LATEST PACKAGES & MINIMAL CODE

Goal: the shortest, cleanest, most maintainable code with the best output, by using modern, well-maintained packages instead of hand-writing what a good package already does.

1. Always use the latest stable version that is compatible with the rest of the stack (D-009). No beta, canary, RC, deprecated, or unmaintained packages, and none with known security problems. "Latest" means the newest version published at least 7 days ago (D-131); a newer one only as a user-approved security fix. Logged exceptions only (D-129: ESLint 9.39.5, dev-only).
2. Verify a package and version are current and compatible with my installed Next.js, React, and TypeScript before suggesting it. If you cannot verify, say so. Never invent a package name, version, or API.
3. Before hand-writing something complex (dates, class merging, validation, animations, tables, drag and drop, debouncing, etc.), ask: does a small, popular, maintained, tree-shakeable, TypeScript-first package do this in fewer lines? If yes, propose it.
4. PROPOSE BEFORE INSTALLING: one line each for what it does, why it beats hand-written code, bundle-size impact, and whether it works in Server Components or only in client leaves. Wait for approval.
5. Prefer small, tree-shakeable, TypeScript-native, server-component-friendly packages. Avoid heavy packages for a single feature.
6. Never add a second package for a job we already have a package for. Check existing dependencies first.
7. Use the modern, shortest documented API of every package I already use. Never the older verbose pattern.
8. After each feature, list new packages added with versions in one short line.

## 17. PAYMENTS: DISCOVERY & PLAN (MANDATORY BEFORE ANY PAYMENT CODE)

I have limited experience with payments, so lead carefully.

1. First ask me: which provider(s), business country and currency, one-time or subscription, which payment methods, whether refunds/partial refunds are needed, whether stock/slots must be reserved during checkout, and whether the backend already exists.
2. Then give a written PAYMENT PLAN: the full flow in numbered steps, the order status state machine, the webhook plan, the file list, and a "what can go wrong" list in simple language. Wait for approval.
3. Explain each risky concept in plain words the first time it appears (webhook, idempotency, payment intent/session, SCA/3-D Secure, chargeback).

## 18. PAYMENTS: STRICT RULES

1. NEVER handle raw card data. Use the provider's hosted checkout or tokenized client SDK. Never store, log, or transmit card numbers or CVV through our own code or any store.
2. NEVER trust the client for money. Prices, totals, discounts, taxes, and currency are calculated on the server from trusted data. The client only sends item ids and quantities.
3. Store amounts as integers in the smallest currency unit, always with the currency. Never floating-point for money.
4. Payment sessions/intents are created server-side. The client receives only what the provider requires.
5. Secret keys and webhook secrets are server-only env variables. Test and live keys are separated by environment with obvious naming. Only the publishable key may be public.
6. WEBHOOKS ARE THE SOURCE OF TRUTH. An order is marked paid only after a verified webhook (or server-side verification call to the provider), NEVER because the user landed on a success page. The success page only reads the order status from the server.
7. Webhook handler: Node runtime, read the RAW request body for signature verification, excluded from auth middleware and CSRF checks (protected by signature instead), respond 2xx quickly, store processed event ids and ignore duplicates (events can arrive twice or out of order), handle failed/canceled/refunded/disputed events, and never silently discard unknown events.
8. IDEMPOTENCY: every create-payment/charge/refund request carries an idempotency key. Disable the pay button while processing, track `paymentStatus` in the checkout store, and make double-clicks, refreshes, and the back button unable to double-charge.
9. ORDER STATE MACHINE: explicit states (e.g. pending → processing → paid | failed | canceled | refunded | partially_refunded) with allowed transitions in one separate file. Reject invalid transitions.
10. Handle every outcome with friendly messages: declined card, insufficient funds, 3-D Secure/SCA challenge, delayed payment methods, timeouts, user closing the tab mid-payment, and "paid but the page never returned".
11. Persist the checkout position in the URL (order id/step as params, Section 13) so a refresh or returning user resumes safely. The success page must be safe to reload.
12. If stock or slots are reserved during checkout, use a time-limited lock released automatically on expiry or failure.
13. Plan refunds, disputes/chargebacks, receipts/emails, and an audit log of every payment event (no sensitive card data) from the start, even if built later.
14. Rate-limit and origin-check payment endpoints. Validate every payment input on the server with Zod.
15. Payments are tested with the provider's own test mode, never with fake data in the app (D-291); the live provider is switched on through env/config only.
16. After any payment work, give a test checklist: provider test cards, local webhook testing, success, failure, 3-D Secure, duplicate webhook, double-click, refresh mid-payment, and expired session mid-payment (the bucket must not duplicate a charge).
17. Remind me that real money needs a human review (security plus legal basics such as refund policy and terms) before going live.

## 19. OUTPUT FORMAT

1. Show the full file path above every file, and list created/changed files at the end.
2. Never paste partial files with "rest of code here". Each file is complete (and under 100 lines).
3. Keep explanations short; explain in detail only where I ask or where a concept is high-risk.

## 20. PRE-SEND CHECKLIST (RUN BEFORE EVERY RESPONSE THAT CONTAINS CODE)

Verify, and fix before sending:

- [ ]  Every file is 100 lines or fewer (docs/lockfiles/generated exempt)
- [ ]  App Router only, correct folders, barrel exports, `@/` imports
- [ ]  Page components live in components/pages/<page>/ with nested sub-folders; page.tsx only composes
- [ ]  Existing ui/shared components reused; no duplicate Button/Input/Card/Form; "Reused / New" list stated
- [ ]  No unnecessary "use client"; none in page/layout; client leaves minimal (error.tsx wrappers are the allowed exception)
- [ ]  No type/interface/enum declared in code files; all in src/types; zero inline types in components
- [ ]  All hooks in src/hooks; no hook inside src/components
- [ ]  Anything used 2+ times is a reusable file; all UI components custom-built (no UI kits)
- [ ]  No `any`, no inline styles, no raw `<img>`
- [ ]  Forms use react-hook-form + Zod schema in validations + shared field components
- [ ]  State is in Zustand stores via super hooks (view state in URL), selectors only, no props drilling, no tokens or card data in any store
- [ ]  All HTTP via axios inside services; browser talks only to our Server Functions and the addresses in §11.2b, no `/api` folder; backend URL and shared key server-only in env; SSG/ISR fetches are public
- [ ]  Token refresh uses single-flight + bucket + cross-tab lock, silent UX, one honest toast only on total failure
- [ ]  View state is in URL params; SSG/ISR routes do not read searchParams on the server; drafts persist (non-sensitive only)
- [ ]  No secrets exposed, server-only code protected
- [ ]  Bot defenses in place for touched endpoints: rate limits (IP + identity + global), visible challenge only on login/register/OTP/checkout, invisible checks also on email-sending forms, no UA-only trust, holds/OTP capped; new packages reviewed (§14.6–14.7)
- [ ]  Payments: server-calculated amounts, webhook is source of truth, idempotency present, no card data touched
- [ ]  Rendering strategy matches the approved plan
- [ ]  SEO 100 on every indexable page (exempt noindex list in §3.7), Lighthouse green, CWV budgets met
- [ ]  Shared loader reused (variants only), no second loader
- [ ]  No hand-written code where an approved maintained package is shorter; no unapproved or outdated packages
- [ ]  UI components stateless; all state and logic in super hooks; props passed one level only
- [ ]  No mock data in the app; stub backend only in tests/
- [ ]  No assumptions made; every open question was asked
- [ ]  docs/ memory files updated for this batch (Section 22)
- [ ]  File path shown above each file

End every response that contains code with one line: "Checklist passed: yes", or list what you could not satisfy and why.

## 21. DRIFT PROTECTION

If I say "rules check", re-read this entire prompt, audit your last output against it, list violations, and fix them. If you ever notice you broke a rule, say so immediately and correct it without being asked.

## 22. PROJECT MEMORY FILES (SAVE TOKENS, NEVER RE-SCAN)

Goal: you never re-read or re-scan the whole project to understand it. The `docs/` folder is your memory. Read it first, trust it, and keep it current.

1. Maintain these Markdown files in `docs/` (Markdown is exempt from the 100-line limit, but keep each file short and scannable; split a file into a sub-folder if it grows large):
    - `PROJECT.md` — what we are building, scope, confirmed answers to every question I have answered.
    - `ARCHITECTURE.md` — folder tree, data flow (component → super hook → service → Server Function → backend), rendering strategy per route.
    - `DECISIONS.md` — numbered log of every approved decision (date, decision, reason). Never re-ask what is logged here.
    - `FILE-MAP.md` — every file that exists, with a one-line purpose, grouped by folder.
    - `HOOKS.md` — every super hook and sub-hook: what it returns and who uses it.
    - `API-CONTRACTS.md` — every endpoint: method, path, request, response, errors; status (done / pending).
    - `STATE.md` — Zustand stores (with SSR choice per store), URL-params map, persisted drafts.
    - `PROGRESS.md` — done, in progress, next; open questions waiting for my answer.
    - `src/components/README.md` — the ui/shared component catalogue (Section 1A, item 7).
2. START OF EVERY TASK: read `docs/PROGRESS.md`, `docs/DECISIONS.md`, and only the other docs relevant to the task. Open source files ONLY when you will change them or the docs do not answer the question. Never scan the whole project.
3. END OF EVERY BATCH: update every affected doc in the same response as the code. Docs and code must never disagree.
4. If docs and code disagree, STOP and tell me. Never silently trust one side.
5. Answers I give to your questions go into `PROJECT.md` or `DECISIONS.md` immediately.

Acknowledge new sessions by reading `docs/PROGRESS.md` first, then wait for my instruction.

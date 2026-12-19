# PLAN — PART 6: BOT SECURITY & ABUSE DEFENSE

Status: **APPROVED (D-115)** with answers D-116–D-124 (override text above where they differ). No code and no installs. Builds on D-001–D-114 (rate limits D-047/D-056/D-090, CSP D-086, Vercel Pro D-072, backend owns payments D-097).
Sources are linked inline. Anything not checked against an official source is marked **(unverified)**.

## 0. Bundle analyzer re-check (D-110)

- `@next/bundle-analyzer` does **nothing under Turbopack** in Next 16 (it is a no-op). Since Next **16.1**, the replacement is the built-in command `next experimental-analyze`.
  Sources:
  - https://github.com/vercel/next.js/issues/77482 (maintainer note: #84614 makes it a no-op, #87255 points to the new command)
  - https://github.com/vercel/next.js/discussions/86731 ("generally available in next@16.1")
- **Proposal:** add the script `"analyze": "next experimental-analyze"`. It needs no package, so we drop `@next/bundle-analyzer`.
- It is a CLI command marked *experimental*. It never changes the build output (D-087 banned experimental *runtime* flags). Do you accept it? (Q1)

## 1. Layers of defense (cheapest to run first)

```
Internet ─▶ Vercel platform DDoS mitigation (always on)
         ─▶ Vercel WAF: Bot Protection managed ruleset + AI Bots ruleset + custom rules / WAF rate limits
         ─▶ CDN cache (static shell, 'use cache' data) → most traffic never reaches a function
         ─▶ proxy.ts (cheap checks only)
         ─▶ route handler: assertSameOrigin → Upstash rate limits (IP + identity + global) → BotID check (sensitive routes) → Zod
         ─▶ backend (real limits, fraud tools, OTP/SMS provider limits)
```

Vercel facts, from official docs:
- **Vercel Firewall:** platform-wide DDoS mitigation plus a custom WAF. https://vercel.com/docs/vercel-firewall
- **Bot Protection managed ruleset:** generally available on all plans, *at no additional cost*. It challenges non-browser traffic, and **verified bots are allowed by default**. https://vercel.com/changelog/bot-protection-is-now-generally-available · https://vercel.com/kb/guide/how-to-utilize-vercels-bot-management-features
- **WAF rate limiting:** Fixed Window or Token Bucket, set per rule. On Pro (without Priority) the rate-limit keys are **IP and JA4 digest** only. https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting · https://vercel.com/docs/vercel-firewall/priority-projects
  - WAF rate-limit **price per request on Pro: (unverified).** The doc says it is "determined by region"; I could not read the table.
- **Spend Management (Pro):** set a budget, get notified, trigger a webhook, or **pause production deployments** when it is reached. https://vercel.com/docs/spend-management

## 2. Bot challenge (one option, as requested)

**Recommendation: Vercel BotID.** https://vercel.com/docs/botid
- It is an *invisible* challenge: no puzzle to solve, which helps accessibility and conversion.
- The server calls `checkBotId()`.
- **Basic** level: free on all plans.
- **Deep Analysis** (Kasada machine learning): **$1 per 1,000 `checkBotId()` calls on Pro**. Page views without a check cost nothing.
- Package `botid` 1.5.14 (npm, 2026-12-03). Peer deps: next `*`, react ^18 || ^19. Maintainers are Vercel staff plus `vercel-release-bot`.
- §16 proposal:
  - **What:** client challenge plus server check.
  - **Why:** it is native to our host and invisible.
  - **Bundle:** a small client script, loaded only on the protected pages (KB **unverified until measured**).
  - **Runs in:** client leaf + route handler.
- **Used only on:** login, register, OTP send and checkout place-order (and the form-submission pattern from the docs). It is never on public pages, so it costs nothing for SEO or Lighthouse on indexable pages. Protected pages are `noindex` but must still be ≥ 90 Performance, so we measure them.
- **CSP impact (unverified):** BotID may load from our own domain through rewrites. Confirm with the getting-started doc at the milestone.
- **Local and mock:** a no-op checker behind the same interface (like the rate limiter, D-056). Docs: "Local Development Behavior" page.
- **Alternative, not chosen:** Cloudflare Turnstile. It is privacy-friendly, works without proxying traffic through Cloudflare, meets WCAG 2.2 AA, and has a free tier (https://developers.cloudflare.com/turnstile/). We'd need a third-party script plus CSP domains **(unverified)**, and pricing tiers are **(unverified)**.

## 3. Threats

### 3.1 Fake crawlers
- **Attack.** A scraper sets its User-Agent to "Googlebot" or "GPTBot" so we treat it nicely.
- **Detect.** We trust a crawler only when it is verified:
  - **Google:** reverse DNS to `googlebot.com` / `google.com` / `googleusercontent.com`, then forward DNS back to the same IP, or a match against Google's published IP-range JSON files. https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests
  - **AI bots** publish IP lists, as reported by third-party summaries **(official pages not read, so unverified)**:
    - OpenAI: `openai.com/gptbot.json`, `searchbot.json`, `chatgpt-user.json`
    - Anthropic: `claude.com/crawling/bots.json`
    - Perplexity: `perplexity.com/perplexitybot.json`
- **Block.**
  - We don't build our own verification. Vercel's Bot Protection already allows **verified** bots and challenges the rest. A request that claims a bot UA but isn't verified is treated as a normal unverified client: WAF rate limits apply, and there's no special allowance.
  - In app code, we never branch on User-Agent (CLAUDE.md §14.6).
- **Test.** `curl -A "Googlebot"` many times against a category page: expect a challenge or limit from the WAF, and no bypass. Firewall dashboard: verified bots show `botVerified=true`.

### 3.2 Inventory hoarding
- **Attack.** Bots add hot items to many carts or checkout sessions so real customers see "sold out".
- **Detect.** Holds per session, IP and account. Sudden rises in active holds per SKU.
- **Block.**
  - A cart add does **not** hold stock. Only a checkout session does (D-050).
  - Active checkout holds are capped at 1 per session, 3 per IP and 2 per account.
  - Hold time:
    - guests whose phone or email isn't verified yet: **5 min** (proposed, Q3);
    - verified users and guests: 15 min (D-050);
    - +10 min at payment redirect (D-099).
  - Flash-sale items have a per-customer quantity limit (account, phone and session; proposed 2 per SKU, Q4), enforced server-side at cart add and at place-order.
  - Creating a checkout session requires BotID.
- **Test.** Script 10 sessions from one IP that create checkouts: the 4th is refused. A flash-sale quantity of 3 is refused. Holds expire on time.

### 3.3 SMS pumping / OTP abuse
- **Attack.** Bots request thousands of OTP SMS to premium or foreign numbers, and we pay the SMS bill.
- **Detect.** OTP sends per minute or day, failure ratio, and the spread of number prefixes.
- **Block.**
  - **Bangladesh mobile numbers only.** The server validates `+8801[3-9]XXXXXXXX` (11 digits after +880, operator prefixes 3–9). A regex is enough, so no package.
  - Rate limits: per phone 3 per 10 min (D-090), per IP 10 per hour (proposed), and a **global cap** (proposed 500 per hour, Q5).
  - A **daily budget** (proposed 2,000 SMS per day, Q5). At 80% an alert is sent. At 100% OTP send is paused with "Try again later", and email login keeps working.
  - BotID on OTP send.
  - A code is invalidated after 5 wrong tries (D-090).
  - The backend also sets its SMS-provider limits.
- **Test.** A non-BD number gets 422. The 4th send to the same phone gets 429. Simulate the global cap and the budget (mock env `MOCK_OTP_DAILY_BUDGET`): the alert fires and send pauses.

### 3.4 Credential stuffing
- **Attack.** Bots try leaked email/password pairs from other sites.
- **Detect.** Failures per account, per IP and globally. Many accounts tried from one IP.
- **Block.**
  - Per account: 5 per 15 min (D-090). Per IP: 20 per 15 min (proposed).
  - **Progressive delay:** 0, 0, 1, 2, 4, 8 s, capped at 8 s, applied server-side per account and IP (Q6).
  - **BotID** on every login. If the Deep Analysis result is a bot, we return the same generic error.
  - Generic error text, the same timing for unknown accounts, and no enumeration (Part 3).
  - The common-password block (D-094) lowers the damage.
- **Test.** Script 30 logins from one IP across 30 emails: limited. Unknown and known emails give the same response and similar timing.

### 3.5 Card testing
- **Attack.** Bots use our checkout to test stolen cards with small payments.
- **Detect.** Payment attempts per session, IP and account. Many failed payments.
- **Block.**
  - Limits: place-order 5 per min per session (D-090), plus 10 per hour per IP and 10 per day per account (proposed).
  - BotID on place-order.
  - Payment retries are limited by the hold window (D-101).
  - **For the backend team:** use provider fraud tools (SSLCommerz returns `risk_level`, so hold orders with `1`), velocity checks, and blocking of card BINs or wallets with repeated failures (D-097).
- **Test.** 6 place-orders in a minute gets 429. The mock provider's "declined" button pressed many times trips the IP and account limits.

### 3.6 Coupon / gift-card brute force
- **Attack.** Bots guess coupon or gift-card codes.
- **Detect.** Failed checks per session, IP and account.
- **Block.**
  - Checks are limited to 10 per 10 min (D-090).
  - **Lockout:** after 10 failures within an hour, coupon and gift-card checks are locked for 1 hour for that session, IP and account (proposed, Q7).
  - Gift-card codes stay long and random (backend: ≥ 16 characters).
  - Responses never say "valid but expired" for unknown codes.
- **Test.** 11 wrong codes leads to the lock. A correct code during the lock is also refused. The lock lifts after the time.

### 3.7 Scraping and DDoS / cost attacks
- **Attack.** Floods or heavy scrapers make Vercel run functions, so the bill grows or the site slows.
- **Detect.** Firewall traffic dashboard, Vercel usage, spend alerts.
- **Block.**
  - **Caching first** (D-011). Catalog pages are static shells with cached data, so most hits are served from the CDN.
  - Dynamic holes (filters, auth) are small.
  - Search and suggest have per-IP limits (proposed 60 per min) and require ≥ 2 characters.
  - **Vercel WAF:**
    - Bot Protection ruleset on, in challenge mode, for non-browser traffic.
    - Custom rate-limit rules on `/api/*` and `/*/search`.
    - "Attack challenge mode" for emergencies **(feature name unverified in this read)**.
  - **Spend Management:** a budget with alerts at 50%, 75% and 100%, plus a webhook to the alert channel. "Pause production" stays **off**, because pausing the shop is worse than the bill (Q8).
- **Test.** A load test against a cached page shows no function invocations. Hammer `/api/search` until 429. A test budget alert reaches the team.

### 3.8 Supply-chain malware
- **Attack.** A malicious or hijacked npm package runs code at install time or ships a backdoor.
- **Block** (CLAUDE.md §14.7):
  - `package-lock.json` is committed, and CI uses `npm ci`.
  - `npm audit --audit-level=high` runs in CI.
  - **Dependabot** (GitHub, free) handles version and security updates, grouped weekly. Every update PR passes the full CI gate (D-111).
  - Every new package is reviewed before approval: maintainers, weekly downloads, last publish date, repo link, install scripts, and `npm view <pkg> scripts`.
  - Exact versions are pinned with `save-exact=true` in `.npmrc`.
  - `ignore-scripts` is not set globally, because some approved tools need them **(unverified per package; checked at install)**. Instead CI lists packages with install scripts and fails on unknown ones (Q2).
- **Test.** Add a fake dependency with a `postinstall` in a branch: CI fails. Dependabot opens a PR.

## 4. Monitoring and alerts

**What we log.** Structured, server-only, with no tokens, passwords, OTP codes, full phone numbers or card data (§14.5). Phones are masked as `+88017******89`.
- rate-limit hits (route, key type, not the key value);
- BotID verdicts;
- OTP sends (count, masked phone);
- login failures (count per bucket);
- lockouts;
- checkout holds created or expired;
- place-order attempts;
- webhook pass-through status;
- 5xx errors.

**Where logs go.** Vercel runtime logs (Pro retention **unverified**). Long-term storage or log drains are a later decision.

**Alerts:**

| Trigger | Threshold (proposed) | Channel |
|---|---|---|
| OTP daily budget | 80% and 100% | email + chat |
| Global OTP cap reached | any | email + chat |
| Login failures | > 200 / 10 min globally | chat |
| Coupon/gift-card lockouts | > 20 / hour | chat |
| Place-order 429s | > 50 / hour | chat |
| Spend Management | 50 / 75 / 100% | email + webhook |
| 5xx rate | > 2% for 5 min | chat |

**Who gets alerts and how:** Q8. The alert sender is a small server-only webhook caller to the chosen channel. No new package.

## 5. New and changed files (≤100 lines each)

- `src/lib/security/`:
  - `bot-check.ts` (BotID wrapper with a no-op variant)
  - `is-bd-mobile.ts`
  - `progressive-delay.ts`
  - `lockout.ts`
  - `otp-budget.ts`
  - `hold-limits.ts`
  - `mask-phone.ts`
  - `send-alert.ts`
- `src/config/security/`:
  - `bot-protected-routes.ts`
  - `abuse-limits.ts` (all numbers in one place)
  - `alerts.ts`
- `.github/workflows/ci.yml`, `.github/dependabot.yml`, `.npmrc` (`save-exact=true`)
- New env, all server-only:
  - `ALERT_WEBHOOK_URL`
  - `OTP_DAILY_BUDGET`
  - `OTP_GLOBAL_PER_HOUR`
  - `MOCK_OTP_DAILY_BUDGET` (dev)
- **Vercel dashboard tasks** (not code): Bot Protection ruleset, AI Bots ruleset kept on "allow" (D-044), WAF rate-limit rules, Spend Management budget.

New packages (§16, **proposed, not installed**): `botid` 1.5.14 only.

## 6. CLAUDE.md edits (applied, D-115 on approval)

**§14, before:** ended at item 5, "Never log sensitive data. No `console.log` left in code."
**§14, after:** adds:
- **item 6, BOT DEFENSE:**
  - no User-Agent-only trust;
  - rate limits by IP, identity and global;
  - generic errors;
  - challenge only on login, register, OTP and checkout, never on public pages;
  - holds and flash-sale quantity capped;
  - OTP BD-only with a daily budget;
  - public pages served from cache.
- **item 7, SUPPLY CHAIN:**
  - lockfile committed, `npm ci`;
  - `npm audit` and Dependabot in CI;
  - every new package reviewed (maintainers, downloads, last publish, install scripts);
  - no install scripts from unknown packages.

**§20, before:** `- [ ]  No secrets exposed, server-only code protected`
**§20, after:** that line, plus:
`- [ ]  Bot defenses in place for touched endpoints: rate limits (IP + identity + global), challenge only on login/register/OTP/checkout, no UA-only trust, holds/OTP capped; new packages reviewed (§14.6–14.7)`

## Approved answers

D-116 `next experimental-analyze` · D-117 BotID Deep on login/OTP send/place-order, Basic on register · D-118 unverified-guest hold 5 min · D-119 flash-sale 2 per item per customer, per-sale override · D-120 OTP 200/h and 1,000/day in `src/config/business/otp-limits.ts` (moved from `config/security/abuse-limits.ts`) · D-121 delays approved · D-122 lockout approved · D-123 alerts to user email (`ALERT_EMAIL` server env), pause-production OFF · D-124 unverified items verified at their milestone.

**Open for its milestone (not blocking M0):** how alert emails are sent (an email API needs a §16 proposal, or the backend sends them) — asked at milestone 5.

## Open questions (Part 6) — ANSWERED (kept for history)

1. **Bundle analysis:** use the built-in `next experimental-analyze` CLI (no package, experimental label) instead of `@next/bundle-analyzer`?
2. **Bot challenge:** approve Vercel BotID (`botid` 1.5.14), with Deep Analysis on login, OTP send and place-order ($1 / 1,000 checks on Pro) and Basic (free) on register? Or Basic everywhere?
3. **Unverified-guest hold time:** 5 min, or something else?
4. **Flash-sale limit:** 2 per SKU per customer by default, configurable per sale?
5. **OTP budget:** global cap of 500 per hour and daily budget of 2,000 SMS: OK, or what is your expected volume?
6. **Login progressive delay:** 0, 0, 1, 2, 4, 8 s (cap 8 s): OK?
7. **Coupon/gift-card lockout:** 1 hour after 10 failures within an hour: OK?
8. **Alerts:** who receives them, and where (email address(es), Slack, Telegram or another chat)? Keep Vercel "pause production" off?

## Audit change (D-139)

`POST /newsletter/subscribe` uses BotID Basic and the same generic 204 response. Rate limits are **proposed**: 5 per hour per IP and 1 per day per email. To confirm in the READY message.

> **Admin (D-147, D-152):** staff login uses the same rate limits and BotID; security limits are deploy-only, never admin-editable. `/api/revalidate` is HMAC-signed and rate-limited (D-153).

> **Back-in-stock (D-170):** `POST /api/stock-alerts` is rate-limited per D-047 (IP + email + global) with BotID Basic for guests; generic 202 response.

## Launch status (D-263)
DONE: login/OTP limits, BotID on sign-in + newsletter, IP allowlist for admin. LAUNCH: limits + BotID on cart holds, checkout, place-order, guest tracking; hold caps (D-118) (L7–L8, L12). POSTPONED: coupon/gift-card check limits (features postponed).

# PLAN — PART 3: AUTH & SECURITY

> **D-269 (2026-12-19): the admin moved to `<domain>/admin`.** Wherever this plan says `admin.<domain>`, `admin.localhost` or "admin host", read `/admin` on the shop's domain; staff cookies are `__Secure-adm_*` with Path=/admin and SameSite=Strict; the staff API is `/admin/api/*`. Details: `docs/plan/19-admin-path-move.md`.

Status: **APPROVED (D-096).** Answers D-086–D-095 below override the draft text above where they differ. No code, no installs. Builds on D-001–D-085.
Sources are linked inline; anything not checked against a source is marked **(unverified)**.

## 1. Auth model (§11.9, §12.1, D-032)

- The backend issues an **access token** (short-lived) and a **refresh token** (long-lived, rotated on each use).
- Only BFF route handlers ever see tokens. They are stored as cookies with these attributes:

| Cookie | Attributes | Purpose |
|---|---|---|
| `at` | httpOnly, Secure, SameSite=Lax, Path=/, Max-Age = access TTL | access token |
| `rt` | httpOnly, Secure, SameSite=Strict, Path=/api/auth, Max-Age = refresh TTL | refresh token, sent only to the auth routes |
| `sx` | **not** httpOnly, Secure, SameSite=Lax | non-sensitive expiry timestamp only, used for proactive refresh (§12.11) |
| `cart_sid` | httpOnly, Secure, SameSite=Lax | device cart/checkout-draft session (D-082) |
| `oauth_tx` | httpOnly, Secure, SameSite=Lax, Path=/api/auth/oauth, 10 min | OAuth `state` + PKCE verifier + `returnTo` |

- Locally, `Secure` is off on `http://localhost` (env-driven in `src/config/auth/cookies.ts`).
- Browser JS can read only `sx`. Nothing sensitive is ever put in a store (§10.8).

## 2. Sign-in methods and flows

```
EMAIL/PASSWORD
LoginForm ─RHF+Zod─▶ useLoginForm ─▶ services/auth/login ─▶ POST /api/auth/login (dedicated handler)
   handler: origin check → rate limit → Zod → resolver → backend → Set-Cookie at/rt/sx → { user }
   client: auth store setUser → POST /cart/merge + /wishlist/merge (D-076, D-077) → router.replace(returnTo)

PHONE OTP (login / register / COD verify)
PhoneField → POST /api/auth/otp/send (RL; resendAfter cooldown shown) → OtpField → POST /api/auth/otp/verify
   → same cookie step as above. Mock: code = MOCK_OTP_CODE (dev only, D-078)

GOOGLE / FACEBOOK (authorization-code flow through the BFF)
Button (plain link) → GET /api/auth/oauth/{p}/start?returnTo=…
   handler: create state + PKCE verifier → oauth_tx cookie → 302 to provider
provider → GET /api/auth/oauth/{p}/callback?code&state
   handler: compare state with oauth_tx (mismatch → /login?error=oauth) → backend exchanges code
   (client secret is server-only) → Set-Cookie → 302 to safe returnTo → merges run on next load

GUEST CHECKOUT (D-032): no account; cart_sid + order token cookie for /orders/{id}; tracking by number + phone/email
REGISTER: email or phone + password → backend → verification email/OTP → logged in (unverified flag set)
FORGOT/RESET: email → always 204 (no enumeration) → link /reset-password?token → new password → all sessions revoked
EMAIL VERIFY: /verify-email?token → POST /auth/email/verify; resend is RL with cooldown
LOGOUT (user): POST /api/auth/logout {reason:user} → clear cookies → reset stores → clear drafts → BroadcastChannel "logout"
```

Sources:
- Google: https://developers.google.com/identity/protocols/oauth2/web-server (authorization code exchanged server-side, `state`, redirect-URI validation; PKCE on this flow **(unverified)** in this read).
- Facebook: https://developers.facebook.com/docs/facebook-login/guides/advanced/manual-flow (redirect + server-side code exchange; PKCE support **(unverified)**).
- If a provider has no PKCE, the plan falls back to `state` only.

## 3. Account linking (plain language, §0.9)

**What it is.** One person may sign in with Google today and with email tomorrow. Linking joins both to one account.

**The risk.** Suppose we auto-link "any login with the same email address". Then someone who controls an unverified email at a provider could take over an existing account. This is called account takeover.

**The plan.** It runs on the backend, and the mock simulates it:
**Superseded by D-243 (2026-12-17):** a provider-verified email equal to our account's email signs in and adds the provider; unverified → refused, link later from /account; phone-only accounts never auto-linked.

1. Auto-link only when the provider says the email is **verified**, and our account's email is also verified.
2. Otherwise show "An account with this email exists. Sign in with your password to connect Google." The user links it from inside the account.
3. A phone OTP never links to an email account automatically.
4. Every link and unlink shows in account security and triggers a notification email (backend).
5. A user cannot remove their last sign-in method.

## 4. Refresh bucket (§12, D-020, D-026)

```
request ─▶ 401 TOKEN_EXPIRED ─▶ response-interceptor
   ├─ auth endpoint (login/register/refresh/logout)? → fail normally (never bucketed)
   ├─ already retried flag? → fail (no loop)
   └─ push to bucket {config, resolve, reject, addedAt, signal}
        └─ single-flight-refresh (one promise, isRefreshing)
             └─ cross-tab-lock: navigator.locks.request("auth-refresh")
                  (fallback BroadcastChannel "auth"; locks are same-origin, HTTPS only — MDN)
                  └─ first: check sx — another tab already refreshed? → skip the call
                  └─ POST /api/auth/refresh (network/5xx → backoff ×3; 401/403 → no retry)
   success → session active → flush bucket FIFO, replay each once
   failure → reject all → session expired → SessionWatcher (once): friendly toast,
             POST logout {reason:expired}, keep drafts, full navigation to /login?returnTo=<full path>
timers: overlay after ~400 ms (useDelayedFlag); bucket item max wait 20 s (proposed); aborted signals removed
payments: replayed only with their existing Idempotency-Key (§12.12)
```

- **SSR side (§12.9).** `proxy.ts` checks whether `at` is missing or expired while `rt` exists. If so, it calls the refresh route logic before render, then sets cookies on the response.
- Server components never refresh.
- **Multi-tab sync.** BroadcastChannel messages `login`, `logout` and `refreshed` keep auth state the same in every tab.
- Source: https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API

New files:
- In `src/lib/http/refresh/`, as planned in Part 2b: `bucket-timeouts.ts` and `is-auth-endpoint.ts`.
- `src/lib/auth/broadcast.ts`.

## 5. Route protection (Next 16.5 docs: proxy, data security)

Proxy runs on every request and should do **optimistic checks only**. Real authorization happens next to the data.
Source: bundled Next 16.5 docs, guides "authentication" and "data-security".

| Layer | Does | Doesn't |
|---|---|---|
| `src/proxy.ts` | old /en,/bn → 308 (D-238); refresh-before-render; `/account/*` without `rt` or `at` → 302 `/login?returnTo`; logged-in users visiting `/login` or `/register` → account | DB/role checks |
| DAL `src/lib/auth/get-current-user.ts` (`server-only`, React `cache`) | reads cookies, calls `/auth/me`, returns user or null | — |
| `(account)/layout` | `<Suspense>` hole → `requireUser()` → `redirect` to login | read cookies outside Suspense (build error under Cache Components) |
| every route handler and server action | calls `requireUser()` / `requireRole()` again | trust proxy |

**Roles.** `customer` only on the storefront. Admin is out of scope (D-037). `requireRole` stays available for future roles.

**Forbidden and unauthorized pages.** `forbidden()` and `unauthorized()` need the **experimental** `authInterrupts` flag.

## 6. Security controls

- **CSRF.** Server actions get an automatic Origin/Host check. Route handlers do not, so:
  - every `POST`, `PUT`, `PATCH` and `DELETE` handler runs `assertSameOrigin(req)` from `src/lib/security/`;
  - the check compares `Origin` (or `Sec-Fetch-Site`) with `SITE_URL`, and a failure returns 403;
  - payment webhooks are exempt and verified by signature instead (Part 4);
  - SameSite cookies add a second layer of protection.
- **Rate limiting** (D-047, D-056, Upstash; no-op limiter when the env vars are absent locally). Proposed keys and limits:

  | Endpoint | Key | Limit |
  |---|---|---|
  | login | IP + email/phone | 5 / 15 min |
  | OTP send | phone + IP | 3 / 10 min |
  | OTP verify | phone | 5 / 10 min |
  | forgot / resend verify | IP | 5 / h |
  | register | IP | 10 / h |
  | coupon, gift-card check | session | 10 / 10 min |
  | track order | IP | 10 / 10 min |
  | place-order | session | 5 / min |

  A limited request gets 429 `RATE_LIMITED` with `Retry-After`, and the message stays generic.
- **Generic errors.** Login failure always says "Email/phone or password is incorrect". Forgot-password always answers 204. Register responses don't reveal whether an account already exists (backend sends an email).
- **Env validation.** `src/config/env.ts` (Zod, server-only, D-062) validates the new variables:
  - `AUTH_COOKIE_DOMAIN?`
  - `SITE_URL`
  - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
  - `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET`
  - `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`

  OAuth secrets are server-only. The only public variables are `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_META_PIXEL_ID`.
- **Security headers.** Set in `src/config/security/headers.ts` and imported by `next.config`:
  - HSTS
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy` (camera, mic and geolocation off)
  - `frame-ancestors 'none'` (with `X-Frame-Options: DENY`)
  - CSP, covered below.

### CSP: a real conflict that needs your decision

Verified facts:
- **Next 16.5 docs (CSP guide):** nonces require **dynamic rendering of every page**. That disables static shells and Partial Prerendering. It conflicts with D-011 (Cache Components) and D-039 (speed targets).
- **Google** (https://developers.google.com/tag-platform/security/guides/csp) recommends nonces. It allows `'unsafe-inline'` as a fallback.
  - GA4 without Ads needs:
    - `script-src https://www.googletagmanager.com`
    - `img-src https://www.googletagmanager.com https://*.google-analytics.com`
    - `connect-src https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com`
  - Ads features need more domains.
- **Meta** (https://developers.facebook.com/documentation/meta-pixel/advanced) says to allow scripts from `https://connect.facebook.net`.
  - The pixel image goes to `https://www.facebook.com/tr`, which needs `img-src` and `connect-src https://www.facebook.com` **(unverified for connect-src)**.

Options:
- **A (recommended).** Static CSP header in `next.config`. It keeps every page static.
  - `script-src 'self' 'unsafe-inline' googletagmanager connect.facebook.net`
  - plus the domains above
  - plus `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and the payment gateway hosts (Part 4)

  Inline injection protection is weaker, but React escaping, no `dangerouslySetInnerHTML` (§14.4), and the other directives still apply.
- **B.** Nonce CSP. Strongest protection, but every page is rendered per request. That costs speed, ISR and the CWV budget.
- **C.** Next's **experimental** SRI hash-based CSP. It keeps static pages, but it is experimental. §15/§16 prefer stable features.

## 7. File list (new in Part 3; all ≤100 lines, types in `src/types/auth/`, `src/types/security/`)

- **Route handlers.** `src/app/api/auth/` contains:
  - `login/route.ts`
  - `register/route.ts`
  - `logout/route.ts`
  - `refresh/route.ts`
  - `otp/send/route.ts`, `otp/verify/route.ts`
  - `oauth/[provider]/start/route.ts`, `oauth/[provider]/callback/route.ts`
- **`src/lib/auth/`:**
  - `get-current-user.ts`
  - `require-user.ts`
  - `require-role.ts`
  - `set-auth-cookies.ts`
  - `clear-auth-cookies.ts`
  - `refresh-on-server.ts` (used by proxy)
  - `oauth-tx.ts` (state/PKCE)
  - `safe-return-to.ts`
  - `broadcast.ts`
- **`src/lib/security/`:**
  - `assert-same-origin.ts`
  - `rate-limit.ts`
  - `rate-limit-noop.ts`
  - `rate-limit-keys.ts`
  - `client-ip.ts`
- **Config.** `src/config/auth/cookies.ts` and `src/config/security/{headers.ts, csp.ts, rate-limits.ts}`.
- **Validations.** `src/validations/auth/` contains `login`, `register`, `otp-send`, `otp-verify`, `forgot`, `reset` and `profile-password`.
- **Pages.** `src/components/pages/{login,register,forgot-password,reset-password,verify-email}/forms/…`.
- **Shared components.** Shared `features/auth/` holds `OAuthButtons`, `AuthCard` and `OtpStep`.
- **Hooks.** The auth form hooks listed in `HOOKS.md`.
- **Mocks.** `src/mocks/handlers/auth/*` (oauth simulated: start → callback with a fake code).

**Stores.** No new stores. Auth uses the existing `auth` store (profile only) and `session` store.

## 8. What you must test

1. Log in on two tabs. Expire the token (`x-mock-fault: TOKEN_EXPIRED`). Fire 5 requests at once.
   - Expected: exactly one refresh call, all 5 replayed, no toast.
2. Make the refresh fail.
   - Expected: one toast, one redirect to `/login?returnTo=` with the full path, drafts kept. Then log in again and land in the same place.
3. Do a user logout in tab A.
   - Expected: tab B also logs out, and drafts are cleared.
4. Open a slow refresh (about 1 s).
   - Expected: the overlay appears. For a fast refresh (under 400 ms), nothing appears.
5. Send a `POST` from another origin (curl with `Origin: https://evil.test`).
   - Expected: 403.
6. Fail login 6 times, and request an OTP 4 times.
   - Expected: 429 with a generic message.
7. Try forgot-password and register with an existing email.
   - Expected: the responses don't reveal whether the account exists.
8. Tamper with the OAuth `state`.
   - Expected: rejected.
9. Use `returnTo=https://evil.test`.
   - Expected: ignored, and the user goes home.
10. Open `/account` logged out with JS disabled.
    - Expected: a server redirect to login.
11. Check DevTools.
    - Expected: `at` and `rt` are not readable from JS, and no token appears in any response body or store.
12. Check CSP.
    - Expected: GA4 and Pixel fire with no CSP errors in the console (Tag Assistant).
13. Run Lighthouse to confirm static pages stay static (build output shows ○ / ◐).

## Open questions (Part 3)

1. **CSP:** A (static plus `'unsafe-inline'`, recommended), B (nonce, all dynamic) or C (experimental SRI)?
2. **403/401 pages:** use the experimental `authInterrupts` (`forbidden()`/`unauthorized()`), or stable `redirect`/`notFound` with custom pages?
3. **Token lifetimes** in the mock: access 15 min and refresh 30 days? Should "Remember me" be offered (session cookie vs 30 days)?
4. **Account linking:** do you approve the rules in §3 (auto-link only when both sides are verified)?
5. **Rate-limit numbers** in §6: are they OK as proposed?
6. **Phone OTP for login:** should an unknown phone create an account automatically (register through OTP), or only allow login for existing phones?
7. **Password rules:** minimum 8 characters with no forced symbols (NIST-style), or a stricter rule?
8. **Bucket max wait** of 20 s and backoff 3× (0.5, 1 and 2 s): OK?

## Approved answers (override the draft above)

| # | Decision |
|---|---|
| D-086 | CSP option A (static header). Strict `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`; `form-action 'self'` + payment redirect hosts (Part 4: SSLCommerz verified, bKash/Nagad **unverified**). Unverified domains stay marked. |
| D-087 | Stable `redirect`/`notFound` + own 401/403 pages (`src/app/(shop)/(errors)/unauthorized`, `/forbidden`, noindex). No `authInterrupts`. |
| D-088 | Access 15 min; refresh 30 days with "Remember me" (default on). Off → `rt` is a session cookie (no Max-Age). |
| D-089 | Account-linking rules in §3 approved. |
| D-090 | Rate-limit table approved; each OTP code invalidated after 5 wrong attempts (`OTP_INVALIDATED`, new code required). |
| D-091 | Unknown phone at OTP login → account created after verification; name collected later in the account area (profile shows a "complete your profile" prompt). |
| D-092 / D-094 | Passwords: min 8, max 64+ (we use 128), no forced symbols; blocked if in SecLists `10k-most-common.txt` (MIT, verified). File `src/lib/security/data/common-passwords.txt` (exempt data list, CLAUDE.md §2.1), read by `server-only` `is-common-password.ts`, loaded once and cached in a module variable. Checked case-insensitively on register/reset/change on the server (Zod `superRefine` server-side only; client only checks length). Backend must run the same check (API-CONTRACTS). |
| D-093 | Bucket: 20 s max wait; retries after 0.5, 1, 2 s. |
| D-095 | OTP-phone account never auto-linked to Google; link from account area. |

Source (D-094): https://github.com/danielmiessler/SecLists/blob/master/LICENSE (MIT) · https://github.com/danielmiessler/SecLists/blob/master/Passwords/Common-Credentials/10k-most-common.txt (10,000 entries). Licence notice kept next to the file (`common-passwords.LICENSE`).

## Audit change (D-141)

- The register form and schema use `firstName` and `lastName`, plus a required "I accept the terms" `CheckboxField`.
- The server checks `acceptTerms === true`, otherwise it returns `422 TERMS_NOT_ACCEPTED`.
- The backend stores `acceptedTermsAt`.
- OTP-created accounts (D-091) collect the first and last name later in the account area, where terms are accepted at first sign-in.

> **Staff sessions (D-162):** separate `__Secure-adm_*` cookies on the admin host; 15 min access, 8 h max, 30 min idle. See Part 7 §16.7.

## Launch status (D-263)
DONE: passwordless customer sign-in, session + refresh bucket, route protection, CSRF, rate limits, CSP (M5). LAUNCH: COD phone OTP (`purpose: cod`) in checkout (L8); BotID + rate limits on cart/checkout/place-order/track (L12). POSTPONED: Google/Facebook (D-245), sign-in method linking.

# M5 PLAN — AUTH AND SESSION

Status: **APPROVED (D-227), answers in D-226/D-227.** Batch 1 built (D-228). Builds on Plan Part 3 (`03-auth-security.md`, approved D-096,
answers D-086–D-095, D-141), Part 2b/2c (HTTP layer, stores, hooks), Part 6 (bots, D-115–D-121), D-015, D-020, D-025,
D-026, D-032, D-075–D-078, D-082, D-117, D-215. Where this file and Part 3 differ, the questions at the end decide.

## 1. Scope

| In M5 | Not in M5 |
|---|---|
| Email + password: register, login, logout, forgot/reset, email verify + resend | Cart/wishlist UI and the merge calls themselves (M6; M5 leaves one post-login hook) |
| Phone OTP: send, verify, login/register by OTP (BD numbers only, D-091) | Account area pages (M9) except a minimal `/account` (Q3) |
| Google + Facebook through the BFF (state + PKCE, mock provider locally) | Account linking UI (M9; rules D-089, D-095 enforced in the mock now) |
| Guest identity: device session cookie, kept across login (D-082) | Real SMS/email sending (backend) |
| Refresh bucket, single flight, cross-tab lock, overlay, SessionWatcher, toast | Admin staff auth (M7, D-162) |
| Route protection: proxy + DAL + `requireUser`; own 401/403 pages (D-087) | |
| Per-session mock store (D-015) | |
| CSRF origin checks, rate limits (D-090), BotID on login/register/OTP send (D-117), CSP header (D-086) | |

## 2. Routes and rendering (all under `src/app/[locale]/`, all `noindex`, §3.7 exempt list)

| Route | Rendering | Client JS |
|---|---|---|
| `/login` (email/password tab + phone OTP tab + Google/Facebook) | static shell; `returnTo` read in a client leaf under `<Suspense>` | form leaf (RHF + Zod, lazy resolver as in M4) |
| `/register` | static shell | form leaf |
| `/forgot-password`, `/reset-password?token` | static shell; token read in client leaf | form leaf |
| `/verify-email?token` | static shell; leaf posts the token once | small leaf |
| `/account` (minimal, Q3) | dynamic hole: `requireUser()` inside `<Suspense>` | logout button leaf |
| `(errors)/unauthorized`, `(errors)/forbidden` (D-087) | static | none |

Proxy (§12.9, Part 3 §5): `/account/*` without `at`/`rt` → 302 `/{locale}/login?returnTo=…`; expired `at` + valid `rt`
→ refresh before render and set cookies on the response; signed-in users on `/login` or `/register` → `/account`.
Proxy checks are optimistic; every handler and the account page call `requireUser()` again.

## 3. Flows (unchanged from Part 3 §2 unless noted)

```
EMAIL LOGIN   LoginForm → useLoginForm → services/auth/login → POST /api/auth/login
              handler: assertSameOrigin → rate limit (IP+identity, global) → BotID Deep → Zod → resolver
                       → backend/mock → Set-Cookie at/rt/sx → { user } → auth store → afterLogin() → replace(returnTo)
OTP           PhoneField → POST /api/auth/otp/send (BotID Deep, RL, BD only, daily budget) → { resendAfter }
              → OtpField → POST /api/auth/otp/verify (5 tries then OTP_INVALIDATED) → cookies; unknown phone = new account (D-091)
OAUTH         plain link → GET /api/auth/oauth/{p}/start → oauth_tx cookie (state, PKCE, returnTo) → provider
              → /callback → compare state → backend exchange → cookies → 302 safe returnTo
              mock: start → local fake consent page (dev only) → callback with a fake code
REGISTER      firstName, lastName, email or phone, password, acceptTerms (D-141) → BotID Basic → generic response
FORGOT/RESET  always 204 → /reset-password?token → new password → all sessions revoked
VERIFY        /verify-email?token → POST; resend rate-limited with cooldown
LOGOUT        user: clear cookies, reset stores, clear drafts, broadcast "logout" to other tabs
              expired: keep drafts (D-020)
GUEST         device session cookie (Q4) survives login; afterLogin() is the single place M6 adds cart/wishlist merge
```

Mock "mailbox" (dev only, 404 in production like D-193): `/en/dev/mailbox` lists the verify and reset links and OTP
codes the mock would have sent, so flows can be tested without a mail or SMS provider. OTP code = `MOCK_OTP_CODE` (D-078).

## 4. Refresh bucket and session (Part 3 §4, D-020, D-093)

```
401 TOKEN_EXPIRED → response-interceptor
  auth endpoint? → fail · already retried? → fail
  → bucket {config, resolve, reject, addedAt, signal}   (max wait 20 s; aborted items removed)
  → single-flight refresh (one promise)
     → navigator.locks.request("auth-refresh")  (fallback BroadcastChannel)
        → sx already newer? another tab refreshed → skip call
        → POST /api/auth/refresh  (network/5xx: retry 0.5/1/2 s; 401/403: no retry)
  success → flush FIFO, replay each once · failure → reject all → session=expired
SessionWatcher (client leaf, once): friendly toast → POST logout {reason: expired} → full navigation to
  /{locale}/login?returnTo=<full path + params>. Drafts kept. Overlay: shared Loader, only after ~400 ms, no text.
Multi-tab: BroadcastChannel "auth": login | logout | refreshed.
Payments (M8): replayed only with their existing Idempotency-Key.
```

## 5. Auth state on first load — see Q1 (changes the approved STATE.md pattern)

## 6. Per-session mock store (D-015, D-025) — see Q2

Local: `.mock-store/<sid>/<domain>.json`, atomic write (temp file + rename), `mock_sid` httpOnly cookie, gitignored.
Domains in M5: `users` (shared, seeded demo users), `sessions` (tokens + expiry, rotation), `otp`, `mailbox`,
`rate-state` only if Upstash is absent (no-op limiter otherwise). `MOCK_ACCESS_TTL_S` (short, e.g. 60 s) to exercise
the bucket; `x-mock-fault: TOKEN_EXPIRED` forces it. Passwords in the mock are hashed (`node:crypto` scrypt), never stored plain.

## 7. Security

- CSRF: `assertSameOrigin` (existing `is-same-origin.ts`) on every state-changing handler; 403 on mismatch.
- Rate limits (D-090 table) via the existing `src/lib/rate-limit/`; keys IP + identity + global; 429 + `Retry-After`, generic text.
- BotID (D-117): Deep on `POST /api/auth/login` and `/api/auth/otp/send`, Basic on `/api/auth/register`; added to
  `BOT_PROTECTED_ROUTES`; server calls `isBotRequest`. Invisible only (Q5). Never on page loads.
- Generic errors, no enumeration (Part 3 §6). Common-password list (D-094). Logs mask phones, never log tokens/codes.
- CSP (D-086 option A, static header) added to `src/config/next/security-headers.ts` (split file if > 100 lines);
  BotID's own script paths checked against its docs at the batch (Part 6 marked this **unverified**).
- `safeReturnTo`: same-origin relative paths only; anything else → `/{locale}`.

## 8. Stores, hooks, components

- Stores (STATE.md): `session` (module-level), `auth` (per-request provider), `ui.toasts[]` added.
- Hooks: `useAuth`, `useHydrateAuth` (or Q1 B variant), `useSessionWatcher`, `useRefreshOverlay`, `useLoginForm`,
  `useRegisterForm`, `useOtp`, `usePasswordReset`, `useEmailVerification`, `useOAuthStart`, `useDelayedFlag`,
  `useBroadcastAuth`; store hooks `use-auth-store`, `use-session-store`.
- Reused: Button, Input/TextField, Form, Checkbox, Tabs, Card, Loader, Dialog, ErrorView, NavLink, VisuallyHidden.
- New shared: `shared/toast/` (Toast + Toaster, ui store; the only toast in the app), `shared/form/PasswordField`
  (show/hide with the eye icon D-203), `shared/form/PhoneField` (+880 prefix), `shared/form/OtpField`;
  `features/auth/` `AuthCard`, `OAuthButtons`, `OtpStep`, `SessionWatcher`, `RefreshOverlay`.
- Header account icon: link to `/account` (signed in) or `/login` (anonymous), fixed size (no CLS).

## 9. Files (summary; full list per batch, all ≤ 100 lines)

`src/app/api/auth/{login,register,logout,refresh,me,otp/send,otp/verify,password/forgot,password/reset,email/verify,
email/resend,oauth/[provider]/start,oauth/[provider]/callback}/route.ts` · `src/lib/auth/*` (Part 3 §7) ·
`src/lib/http/{response-interceptor,refresh/*}.ts` · `src/services/auth/*` · `src/validations/auth/*` ·
`src/mocks/{store/*,helpers/{session,tokens,password-hash}.ts,handlers/auth/*,data/users.ts}` ·
`src/store/{session,auth}/*`, `src/store/provider/AuthStoreProvider.tsx` · `src/types/{auth,store,security}/*` ·
`src/components/pages/{login,register,forgot-password,reset-password,verify-email,account}/…` · dictionaries `auth` (en, bn).
New env (server-only, `.env.example`): `MOCK_ACCESS_TTL_S`, `MOCK_OTP_CODE`, `GOOGLE_CLIENT_ID/SECRET`,
`FACEBOOK_APP_ID/SECRET`, `AUTH_COOKIE_DOMAIN?`, `OTP_DAILY_BUDGET`, `OTP_GLOBAL_PER_HOUR`.
**New packages: none** (Web Locks and BroadcastChannel are built in; scrypt is `node:crypto`; Upstash and botid exist).

## 10. Batches (stop after each for review)

1. Mock store + session cookie + tokens + demo users; auth contract schemas; env vars. Unit tests.
2. Auth route handlers (login, logout, refresh, me) + cookies + CSRF + rate limits + BotID + mock handlers. Unit + e2e (API).
3. HTTP layer: response interceptor, bucket, single flight, cross-tab lock, session signals; `session` store. Test-first.
4. `auth` store + provider + first-load auth state (Q1) + header account link + SessionWatcher + toast + overlay.
5. Login page (email + OTP tabs) + shared PasswordField/PhoneField/OtpField + OTP handlers + mailbox page.
6. Register, forgot/reset, verify email.
7. OAuth (start/callback, mock provider page) + `safeReturnTo`.
8. Proxy protection + refresh-before-render (D-234: proxy → `GET /api/auth/refresh?returnTo=` → 303 back, or to
   login on failure; `safeReturnTo` tests) + `/account` minimal + 401/403 pages + CSP header.
9. Part 3 §8 test list as Playwright specs (two tabs, 5 parallel requests → one refresh, slow refresh overlay, total
   failure → one toast, cross-origin 403, rate limits, enumeration, OAuth state tamper, open redirect, JS-off redirect,
   cookies unreadable from JS) + Lighthouse on the changed public pages (static shells must stay ○/◐).

## 11. Risks in plain words (§0.9)

- **Session fixation / stolen tokens:** tokens live only in httpOnly cookies; the refresh token is sent only to
  `/api/auth` and rotates on every use, so a copied old refresh token stops working.
- **Double refresh across tabs:** with rotating refresh tokens, two tabs refreshing at once would log the user out;
  the Web Lock lets only one tab refresh and the others reuse its result.
- **Open redirect:** `returnTo` could send users to a fake site after login; only our own relative paths are accepted.
- **Enumeration:** answers never reveal whether an email/phone has an account.
- **SMS pumping:** OTP only to BD numbers, per-phone/IP limits, daily budget, BotID Deep.

## Open questions (M5)

1. **Auth state on first load.** STATE.md planned an `AuthHydrator` server hole in the root layout. With Cache Components
   that makes every page (home, category, product) render a per-request part on the server: a function call per page
   view, and §14.6 wants public pages served from cache. **A:** keep the server hole (account icon correct in the first
   HTML). **B (recommended):** pages stay fully static; a tiny client leaf reads the non-httpOnly `sx` cookie and only
   when it exists calls `GET /api/auth/me` after load (anonymous visitors cause no server work; the account icon is the
   same link either way, so nothing shifts). Protected pages still check on the server.
2. **Mock store on Vercel previews.** D-062 says a preview with `MOCK_BACKEND=true` should refuse to start, but the code
   only blocks production, and you are deploying a preview now. Serverless has no lasting disk, so the file store can't
   work there. **A:** previews keep mock catalog pages but auth/cart routes answer 503 "needs backend" on Vercel.
   **B:** on Vercel the mock store uses the existing Upstash Redis (keys per `mock_sid`, 7-day expiry, no new package).
   **C:** enforce D-062 as written (preview with mocks fails to start; you'd need a backend for any preview).
3. **`/account` in M5:** a minimal protected page (name, contact, verified status, "complete your profile" prompt D-091,
   log out) so protection can be tested; the full account area stays M9. OK?
4. **Guest identity cookie:** Part 3 names `cart_sid`, plus a separate mock-only `mock_sid`. Proposal: the backend sets
   `cart_sid` on the first cart/wishlist/checkout write and the BFF forwards it (the mock does the same, using `mock_sid`
   as its store key); we never mint it ourselves. Login keeps it so M6 can merge. OK, or should the BFF mint it?
5. **Visible challenge:** §14.6 allows a visible challenge on login/register/OTP/checkout; Part 6 chose BotID only
   (invisible, D-117). Confirm: no visible challenge in M5?
6. **Google/Facebook credentials:** do you have (or will you create) the Google OAuth client and Facebook app? Until the
   env vars are set: **A** hide the buttons, **B** show them disabled. (Mock mode always shows them with the fake provider.)
7. **Copy:** the expiry toast and auth screens need en + bn text. I'll send all strings with batch 4–6 for approval
   (as M4-Q9). Proposed toast: "You were signed out to keep your account safe. Sign in again to pick up where you left
   off." / "আপনার অ্যাকাউন্ট সুরক্ষিত রাখতে আপনাকে সাইন আউট করা হয়েছে। যেখানে ছিলেন সেখান থেকে চালিয়ে যেতে আবার সাইন ইন করুন।" OK?
8. **Mock access-token lifetime** for development: 60 s (so the bucket is exercised often) or the real 15 min (D-088),
   with `x-mock-fault: TOKEN_EXPIRED` for tests?

## 12. Guest-first shopping and phone-first login (D-230, Prompt 12 Part B)

**Rule:** nobody is ever forced to sign in to shop. Browse → bag → checkout → payment → order works as a guest
(D-032). No login wall, no blocking modal, no CAPTCHA puzzle (BotID is invisible, D-227 Q5). COD phone OTP (D-049) is a
phone check for that order, not an account sign-in.

### Login page (batch 5, replaces the "email + OTP tabs" layout)
- Opens with ONE field: mobile number → "Send code" → 6-digit code → done. Unknown phone = new account (D-091).
- "Other ways to sign in" (a disclosure, closed by default): email + password, then Google/Facebook (hidden until their
  env vars are set, D-227 Q6). Register / forgot password links live inside it.
- The code step: autofill from SMS (`autocomplete="one-time-code"`, `inputmode="numeric"`), resend after the cooldown,
  "Change number".

### Login prompts (shared component, built in M5; used in M6 and M8)
- `shared/login-prompt/LoginPrompt` (stateless banner/toast: text, optional phone field, action, "Not now"), one
  client leaf per place; super hook `useLoginPrompt(id)` in `src/hooks/auth/`.
- **Never** a modal or full-screen popup. Inline banner in its own reserved space (no layout shift) or a toast in the
  shared toaster. `role="status"` + `aria-live="polite"`; focus never moves to it; Esc / the ✕ button dismisses it.
- **Frequency:** dismissed → the same prompt stays hidden for 7 days (timestamps per prompt id in `localStorage`,
  through the `ui` store's persisted `promptDismissals` slice: `persist` with `skipHydration`, version 1, STATE.md).
  At most one prompt per page view (`ui.activePrompt`). Not shown while a text field has focus; it waits for blur.
  Never shown to signed-in users.
- **Places:**

| Prompt id | Where | Milestone | What it does |
|---|---|---|---|
| `order-success` (main) | order success page, below the order summary | M8 | phone pre-filled from the order, one tap sends the OTP, code field inline; after sign-in this order and every other guest order with the same verified phone are linked to the account (D-232) |
| `cart-points` | cart drawer and checkout, one quiet text line with a link | M6 / M8 | link to login with `returnTo` back to the bag/step; never a popup |
| `track-order` | order tracking page (guests track with order number + phone) | M8 | soft line with a link, below the tracking result |

### Copy (approved, D-232)

| Place | English | Bangla |
|---|---|---|
| Login heading | Sign in or create an account | সাইন ইন করুন বা অ্যাকাউন্ট খুলুন |
| Phone label | Mobile number | মোবাইল নম্বর |
| Phone hint | We'll text you a 6-digit code. No password needed. | আমরা আপনাকে ৬ সংখ্যার একটি কোড পাঠাব। কোনো পাসওয়ার্ড লাগবে না। |
| Send button | Send code | কোড পাঠান |
| Code label | Enter the 6-digit code sent to {phone} | {phone} নম্বরে পাঠানো ৬ সংখ্যার কোডটি লিখুন |
| Verify button | Continue | এগিয়ে যান |
| Resend | Resend code in {seconds}s / Resend code | {seconds} সেকেন্ড পরে আবার কোড পাঠান / আবার কোড পাঠান |
| Change number | Change number | নম্বর পরিবর্তন করুন |
| Other ways | Other ways to sign in | সাইন ইন করার অন্যান্য উপায় |
| Order success (title) | Track your order and get updates | অর্ডার ট্র্যাক করুন, আপডেট পান |
| Order success (text) | Sign in with your phone in a few seconds. We'll add this order to your account. | ফোন নম্বর দিয়ে কয়েক সেকেন্ডে সাইন ইন করুন। এই অর্ডারটি আপনার অ্যাকাউন্টে যুক্ত হবে। |
| Order success (button) | Send code | কোড পাঠান |
| Cart / checkout line | Sign in to use your points and saved addresses. | পয়েন্ট ও সংরক্ষিত ঠিকানা ব্যবহার করতে সাইন ইন করুন। |
| Checkout reassurance | No account needed. You can check out as a guest. | অ্যাকাউন্ট লাগবে না। অতিথি হিসেবেই অর্ডার করতে পারেন। |
| Tracking page | See all your orders in one place: sign in with your phone. | সব অর্ডার এক জায়গায় দেখতে ফোন নম্বর দিয়ে সাইন ইন করুন। |
| Dismiss | Not now | এখন না |
| Dismiss (✕ label) | Close | বন্ধ করুন |

### Batch changes
- Batch 4 adds the `LoginPrompt` component, `useLoginPrompt`, and the `ui` store slices (`activePrompt`,
  `promptDismissals`), with unit tests for the 7-day rule, one-per-view and not-while-typing.
- Batch 5 builds the phone-first login page (above) instead of the tabbed layout.
- Batch 9 adds e2e: guest can reach checkout with no sign-in step; prompt dismissed stays hidden after reload; no
  layout shift when a prompt appears (CLS 0 in the test).

## 13. Batch 5 copy — FOR APPROVAL (D-237: strings first, then code)

Approved earlier (§12, D-232) and reused as is: login heading, mobile number label + hint, Send code, code label,
Continue, Resend, Change number, Other ways to sign in, the expiry message (now a login notice, D-236).
`{…}` are placeholders filled by the page.

### Login page (`/login`)
| Key | English | Bangla |
|---|---|---|
| Page title (tab) | Sign in | সাইন ইন |
| Phone prefix (visible) | +880 | +৮৮০ |
| Phone format error | Enter a Bangladesh mobile number, like 01712345678. | বাংলাদেশের একটি মোবাইল নম্বর লিখুন, যেমন 01712345678। |
| Code format error | Enter the 6-digit code. | ৬ সংখ্যার কোডটি লিখুন। |
| Wrong code | That code isn't right. Check it and try again. | কোডটি সঠিক নয়। আবার দেখে নিয়ে চেষ্টা করুন। |
| Too many wrong codes | Too many wrong tries. Send a new code. | অনেকবার ভুল হয়েছে। নতুন কোড পাঠান। |
| Keep me signed in | Keep me signed in | সাইন ইন করে রাখুন |
| Email label | Email | ইমেইল |
| Password label | Password | পাসওয়ার্ড |
| Show / hide password (button labels) | Show password / Hide password | পাসওয়ার্ড দেখান / পাসওয়ার্ড লুকান |
| Sign-in button | Sign in | সাইন ইন |
| Wrong email or password | Email or password is incorrect. | ইমেইল বা পাসওয়ার্ড সঠিক নয়। |
| Email not confirmed yet (only after a correct password) | Please confirm your email first. We've sent you a new link. | আগে আপনার ইমেইল নিশ্চিত করুন। আমরা আপনাকে একটি নতুন লিংক পাঠিয়েছি। |
| Forgot password link | Forgot password? | পাসওয়ার্ড ভুলে গেছেন? |
| Create account link | Create an account | অ্যাকাউন্ট খুলুন |
| Google / Facebook (hidden until set up) | Continue with Google / Continue with Facebook | Google দিয়ে চালিয়ে যান / Facebook দিয়ে চালিয়ে যান |
| Notice: password changed | Password changed. Sign in with your new password. | পাসওয়ার্ড পরিবর্তন হয়েছে। নতুন পাসওয়ার্ড দিয়ে সাইন ইন করুন। |
| Notice: email confirmed | Email confirmed. You can sign in now. | ইমেইল নিশ্চিত হয়েছে। এখন সাইন ইন করতে পারেন। |

### Shared messages (every auth form)
| Key | English | Bangla |
|---|---|---|
| Required field | This field is required. | এই ঘরটি পূরণ করতে হবে। |
| Email format | Enter a valid email address. | সঠিক ইমেইল ঠিকানা লিখুন। |
| Too many tries (429) | Too many tries. Please wait a few minutes and try again. | অনেকবার চেষ্টা করা হয়েছে। কয়েক মিনিট পরে আবার চেষ্টা করুন। |
| Something went wrong | Something went wrong. Please try again. | কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন। |
| Sending (button busy, screen readers) | Sending… | পাঠানো হচ্ছে… |
| Signing in (button busy) | Signing in… | সাইন ইন হচ্ছে… |

### Register (`/register`)
| Key | English | Bangla |
|---|---|---|
| Page title / heading | Create an account | অ্যাকাউন্ট খুলুন |
| First name | First name | নামের প্রথম অংশ |
| Last name | Last name | নামের শেষ অংশ |
| Contact choice (two tabs) | Email / Mobile number | ইমেইল / মোবাইল নম্বর |
| Password hint | At least 8 characters. | কমপক্ষে ৮ অক্ষর। |
| Password too short | Use at least 8 characters. | কমপক্ষে ৮ অক্ষর ব্যবহার করুন। |
| Common password | This password is too easy to guess. Choose another one. | এই পাসওয়ার্ডটি সহজেই অনুমান করা যায়। অন্য একটি বেছে নিন। |
| Terms checkbox | I accept the {terms} and the {privacy}. | আমি {terms} ও {privacy} মেনে নিচ্ছি। |
| Terms link texts | Terms of Service / Privacy Policy | সেবার শর্তাবলি / গোপনীয়তা নীতি |
| Terms not accepted | Please accept the terms to continue. | চালিয়ে যেতে শর্তাবলি মেনে নিন। |
| Submit | Create account | অ্যাকাউন্ট খুলুন |
| Have an account | Already have an account? Sign in | আগে থেকেই অ্যাকাউন্ট আছে? সাইন ইন করুন |
| Done (email) heading | Check your email | আপনার ইমেইল দেখুন |
| Done (email) text | If this email can be used for a new account, we've sent a link to finish signing up. Open it to confirm your email, then sign in. | এই ইমেইল দিয়ে নতুন অ্যাকাউন্ট খোলা গেলে আমরা সাইন আপ শেষ করার একটি লিংক পাঠিয়েছি। লিংকটি খুলে ইমেইল নিশ্চিত করুন, তারপর সাইন ইন করুন। |
| Phone step text | Enter the 6-digit code sent to {phone} to finish. | শেষ করতে {phone} নম্বরে পাঠানো ৬ সংখ্যার কোডটি লিখুন। |
| Done (phone) heading | You're all set | সব ঠিক আছে |
| Done (phone) text | You can now sign in with your phone or your password. | এখন ফোন নম্বর বা পাসওয়ার্ড দিয়ে সাইন ইন করতে পারেন। |
| Done button | Go to sign in | সাইন ইনে যান |

### Forgot / reset password
| Key | English | Bangla |
|---|---|---|
| Forgot: title / heading | Reset your password | পাসওয়ার্ড রিসেট করুন |
| Forgot: text | Enter your email and we'll send you a link to set a new password. | আপনার ইমেইল লিখুন, নতুন পাসওয়ার্ড দেওয়ার একটি লিংক আমরা পাঠিয়ে দেব। |
| Forgot: button | Send link | লিংক পাঠান |
| Forgot: done | If an account uses this email, we've sent a reset link. Check your inbox. | এই ইমেইলে কোনো অ্যাকাউন্ট থাকলে আমরা একটি রিসেট লিংক পাঠিয়েছি। ইনবক্স দেখুন। |
| Back to sign in | Back to sign in | সাইন ইনে ফিরে যান |
| Reset: title / heading | Set a new password | নতুন পাসওয়ার্ড দিন |
| Reset: field | New password | নতুন পাসওয়ার্ড |
| Reset: button | Save password | পাসওয়ার্ড সংরক্ষণ করুন |
| Link expired or used (reset and verify) | This link has expired or was already used. | লিংকটির মেয়াদ শেষ হয়ে গেছে বা এটি আগেই ব্যবহার করা হয়েছে। |
| Ask for a new link | Send a new link | নতুন লিংক পাঠান |

### Verify email (`/verify-email`)
| Key | English | Bangla |
|---|---|---|
| Title / heading | Confirm your email | ইমেইল নিশ্চিত করুন |
| Checking (loader label) | Confirming your email… | আপনার ইমেইল নিশ্চিত করা হচ্ছে… |
| Resend: text | Enter your email and we'll send a new confirmation link. | আপনার ইমেইল লিখুন, আমরা নিশ্চিত করার নতুন লিংক পাঠাব। |
| Resend: done | If this email needs confirming, we've sent a new link. | এই ইমেইল নিশ্চিত করার প্রয়োজন থাকলে আমরা একটি নতুন লিংক পাঠিয়েছি। |
(On success the page goes to login with the "Email confirmed" notice.)

### Demo mailbox (`/demo/mailbox`, test sites only)
| Key | English | Bangla |
|---|---|---|
| Title / heading | Demo mailbox | ডেমো মেইলবক্স |
| Intro | Emails and text messages this browser would have received. Shown only on test sites. | এই ব্রাউজারে যেসব ইমেইল ও এসএমএস আসত, সেগুলো এখানে দেখা যায়। শুধু টেস্ট সাইটে দেখানো হয়। |
| Empty | No messages yet. | এখনো কোনো বার্তা নেই। |
| Columns | To / Message / Sent / Link or code | প্রাপক / বার্তা / পাঠানোর সময় / লিংক বা কোড |
| Message types | Confirm email / Reset password / Sign-in code / Sign-up attempt | ইমেইল নিশ্চিতকরণ / পাসওয়ার্ড রিসেট / সাইন ইন কোড / সাইন আপের চেষ্টা |
| Open link | Open link | লিংক খুলুন |
| Refresh | Refresh | রিফ্রেশ করুন |

Not shown to users, for the record: an existing account's "someone tried to sign up" email (text written by the
backend; the mock lists it in the mailbox as "Sign-up attempt").

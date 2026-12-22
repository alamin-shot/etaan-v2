# Plan 23: the browser calls the backend directly, `/api` goes away

**Status: closed (D-294).** The backend refuses every call without the shared key, so the browser can't call it. `/api` was removed another way: the files moved to `/bff`. Everything below is history.

**Earlier status:** chosen by the user (D-290); rules changed, no mock data any more (D-291). Step 1 is done: `docs/BACKEND-DIRECT.md` is ready for the backend developer. **Next:** their yes, and a test server address. Then the code.

## 1. What changes

```
Today:  Browser ──> our /api ──> backend            Pages: our server ──> backend
After:  Browser ─────────────> backend              Pages: our server ──> backend (unchanged)
```

- **Unchanged:** pages are still built on our server with real HTML (SEO), with the same cache, design and texts. Hooks and stores stay as they are.
- **Changed:** where the browser services (`src/services/`) send their calls, who sets the cookies, and who does the security checks.

## 2. The jobs of `/api` and where they go

| Job today | After | Who builds it |
|---|---|---|
| Sign-in cookies (customer and staff) that browser code can't read | the backend sets them itself | backend |
| Quiet refresh of an expired sign-in | our browser code calls the backend's refresh. When a page is opened with an expired sign-in, our server sends the browser to the backend's refresh address and back | both |
| Bag id cookie, order cookies of guests | the backend sets and reads them | backend |
| Origin check (other sites can't act for a customer) | the backend checks `Origin`, with an exact list of allowed sites | backend |
| Limits per visitor, phone and account (Upstash) | the backend, every limit in handoff section 16 | backend |
| Bot check on codes, checkout and orders (Vercel BotID) | **can't be used**, it only works for calls to our own server. The backend needs another one | backend, plus a small part here |
| Shared key | only on calls from our server. Browser calls can't carry it, so the backend must accept them without it | backend |
| "Orders paused" switch | the backend answers `ORDERS_PAUSED` | backend |
| Checking what comes in | the backend checks everything; ours remains as a help for the customer | backend |
| Refreshing cached pages after staff save something | the backend calls our refresh address after every staff change too | backend |
| CSV export, photo upload | straight to the backend or its storage | backend |

## 3. What can't be deleted

These are for the server, not for the browser. They move to addresses without `/api`:

| Today | New address | Why |
|---|---|---|
| `/api/revalidate` | `/revalidate` | the backend tells us here that a price or product changed. Without it the shop shows old prices |
| `/api/catalog-exists` | not needed as an address if the check can run inside `proxy.ts`; to be tested | real 404 pages (SEO) |

## 4. What the backend must have before we switch

1. **An address on the same domain as the shop**, for example `https://api.<shop-domain>`. On another domain, Safari and other browsers block the sign-in cookies.
2. CORS for the exact shop address with credentials, never `*`.
3. Cookies: `HttpOnly`, `Secure`, `SameSite=Lax`. The access and bag cookies are for the whole domain (our server needs them to build the account and bag pages); the refresh cookie is only for the API's `/auth` address. Staff cookies are separate from customer cookies.
4. Sign-in answers without tokens in the body. The access expiry time goes in a readable cookie.
5. `GET /auth/refresh?returnTo=…` for opened pages, which only returns to our own site. The same for staff.
6. Every row marked "backend" in section 2.

Most of this differs from what the developer has already built from `BACKEND-HANDOFF.md`. The handoff is rewritten once this plan is approved.

## 5. Risks in simple words

- **Sign-in and checkout must be tested again from zero.** They work today; this replaces their core.
- **The backend stands in the open.** Bots can call it directly. If its limits or bot check are missing, someone can send thousands of SMS at your cost.
- **A missing origin check** would let another website act as a signed-in customer.
- **The backend's address becomes visible** to everyone. That is normal, but its protection must be ready first.
- **The demo needs a new home.** The demo data answers through `/api`, and so do most of our browser tests. See question 3.
- **Later launch**, because both sides have to change and test.

What gets better: one step fewer per call, and the rules live in one place.

## 6. Order of work

Nothing is deleted until its replacement works.

1. `docs/BACKEND-DIRECT.md` tells the backend developer what changes; they confirm it, then it is merged into the handoff.
2. Browser services get the new address (`NEXT_PUBLIC_API_URL`), cookies and CSP. Refresh with the bucket and one refresh across tabs stays.
3. Catalogue and search → bag → sign-in and account → checkout and orders → admin. After each: all tests.
4. Move the refresh address (section 3).
5. Delete `src/app/api`, `src/app/admin/api`, `src/lib/api-handlers`, `src/lib/api-proxy` and what is left unused; update all docs.
6. Security check, Lighthouse, and all tests against the real backend.

## 7. Rules in CLAUDE.md that must change

Only with your approval: §11.2 and §11.3 (browser only to `/api`), §11.7 (demo data behind `/api`), §11.9 (our server sets the cookies), §12.1 (refresh through our address), §14.3 (prefer calls from the server), §14.6 (BotID), and the matching checklist lines. Also D-117, D-227, D-233 and D-288 (1) and (2) in part.

## 8. Questions

| # | Question | Recommendation |
|---|---|---|
| 1 | Which domain will the shop have, and can the backend run on `api.<that domain>`? | Yes; without it this plan doesn't work |
| 2 | Has the developer agreed to build section 4? | Get a written yes before we start |
| 3 | What happens to the demo data? | **Answered:** deleted. Automated tests use a small stub in `tests/` |
| 4 | Does the admin move too, or only the shop? | Shop first, admin after launch |
| 5 | Which bot check? For example Cloudflare Turnstile (a new outside service) | The developer proposes one; you approve it |
| 6 | May I change the CLAUDE.md rules in section 7? | **Answered:** yes, done |
| 7 | Before or after launch? | After: launch with `/api`, then move part by part |

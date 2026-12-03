# ARCHITECTURE

## Folder tree
Not started (comes with the approved plan).

## Data flow

```
Stateless UI component (props only)
   ↑ props (one level)
Client leaf → Super hook              src/app/_hooks/<domain>/
   ↓ calls
Service (one per domain)              src/services/<domain>/
   ↓ axios
Browser: client instance → same-origin /api/...
Server Components: server-side axios instance ─────────┐
   ↓                                                   │
Route Handler (BFF)  src/app/api/...                   │
   ↓                                                   ↓
Data Source Resolver (server-only, the ONLY mock/real decision)
   ├─ MOCK_BACKEND=true  → src/mocks/<domain>/ (data, handlers, helpers)
   └─ MOCK_BACKEND=false → real backend via BACKEND_API_URL
```

- Contracts (shapes, status codes, errors, pagination) defined once in `src/app/_types/api/`; mock and real obey them.
- Build fails if `MOCK_BACKEND=true` in production.

## Session total-failure flow (D-020)

```
axios response interceptor (client)
   ↓ 401 expired token
Refresh bucket (single-flight + queue)
   ├─ refresh OK   → replay queued requests (session = active)
   └─ refresh FAIL → reject queue; session store (module-level) .setState → status = "expired"
                         ↓  (bucket never touches auth store)
Auth provider (per-request, src/store/provider/)
   └─ SessionWatcher (client leaf, uses a super hook) sees status = "expired"
         1. show ONE friendly toast (deduped)
         2. call logout route → clears httpOnly cookies
         3. full page navigation → /login?returnTo=<full path + params>
              → wipes ALL in-memory stores (module-level + per-request)
              → persisted drafts are KEPT (forced expiry)
User-initiated logout → same route, but persisted drafts are CLEARED.
```

## Rendering strategy per route
Not started.

## Admin (Part 7)
Planned only; see `docs/plan/07-admin-dashboard.md` §13–§16 (D-147–D-169). Written in detail at milestone 7.

# PROGRESS

## Status
MILESTONE 0 DONE (2026-12-03). Stopped; waiting for the user before M1. Reference audit done and resolved (D-133–D-144); plan files updated. Teach-back written (`docs/reference/teach-back.md`, D-146); waiting for the user's comparison. NO M0 until approved.

## Done
- **M0 scaffold** (D-175, D-176): packages installed after a 7-day re-check; npm ci, typecheck, lint, build and dev on both hosts pass (2026-12-03).
- Q-1 answered (D-138 amended); uncaptured items designed (teach-back §18.6).
- Walkthrough (19 shots) described in teach-back §18; §16 answered; new scores (all reachable ≥ 90%); D-172–D-174; M0 file list `docs/plan/08-m0-file-list.md` (2026-12-03).
- Prompt 12: D-170 back-in-stock alerts (storefront + admin Inventory view, contracts), D-171 IP allowlist env-only (2026-12-03).
- Prompt 11: Part 7 answers logged (D-147, D-152, D-153 rewritten; D-155–D-169; D-066 and D-140 amended); plan 07 §16; plan 05 milestones (admin = M7). Not committed (user: no add/commit/push) (2026-12-03).
- Prompt 10 Task C: Part 7 admin plan written (`docs/plan/07-admin-dashboard.md`); D-148–D-151, D-154 logged; D-147, D-152, D-153 HELD (conflicts) (2026-12-03).
- Prompt 10 Task A: reference round 2 (76 shots in `.reference-shots/round-2/`); teach-back §17; all non-blocked pages ≥90% (2026-12-03).
- Prompt 10 Task B: `docs/reference/user-walkthrough-checklist.md` written (2026-12-03).
- Teach-back `docs/reference/teach-back.md` with 18 internal screenshots in gitignored `.reference-shots/` (2026-12-03).
- Newsletter limits approved (D-145).
- Reference audit (D-132) done; gaps resolved D-135–D-144; 7-day fallbacks D-133; 16.4.6 feature check D-134 (2026-12-03).
- Plan Part 6 approved (D-115, 2026-12-03); D-116–D-124 logged.
- Plan Part 5 approved (D-114, 2026-12-03); D-106–D-113 logged. CLAUDE.md §14.6–14.7 + §20 bot/supply-chain rules added (confirmed D-115).
- Plan Part 4 approved (D-105, 2026-12-03); D-097–D-104 logged (backend owns payments).
- Plan Part 3 approved (D-096, 2026-12-03); D-086–D-095 logged; CLAUDE.md §2.1 data-list exemption (D-094).
- Plan Part 2 approved (D-085, 2026-12-03); D-082–D-084 logged; `API-CONTRACTS.md`, `HOOKS.md`, `STATE.md` written.
- Plan Part 1 approved (2026-12-03): `docs/plan/01-foundation.md`.
- `docs/` memory files created (2026-12-03).
- Package versions approved (D-009); tooling, structure, mock-store decisions logged D-009–D-015.
- CLAUDE.md replaced with Zustand version; D-016 logged (2026-12-03).
- Batch 6 answers logged D-030 (update), D-061–D-064; D-024 superseded; CLAUDE.md §11.7 edited (2026-12-03).
- Batch 5 answers logged D-056–D-060 (2026-12-03).
- Batch 4 answers logged D-042–D-055; CLAUDE.md §3.7 and §20 edited (2026-12-03).
- Batch 3 answers logged D-026–D-041 (2026-12-03); CLAUDE.md §3/§20 edit (D-039) on hold.
- Batch 2 answers logged D-012 (Node), D-017–D-025; CLAUDE.md §1, §10.2, §10.7, §12.8, §13.6, §16.1 edited.

## In progress
- Waiting on the user: M0 review; questions M0-1 to M0-4.

## Next
- Milestone 1 (design tokens + all ui/ components, D-113).

## Open questions
- Checked at A1: `__Host-` cookies on `admin.localhost`; theme via proxy param.
- M0-1: enable `partialPrefetching` (docs recommend `true` for new Cache Components apps)?
- M0-2: enable experimental `globalNotFound` for our own 404 on unmatched URLs?
- M0-3: `AGENTS.md` (written by `next dev`): commit, gitignore, or leave?
- M0-4: local Node is 26.12.1 but `engines` needs >=26.14.0 (npm only warns).
Teach-back §16 questions (cart drawer, quick add, ATC without size, login, checkout, order/tracking, account, search, mobile filters, header scroll). Later: alert email transport (M5); PSI re-run when `PAGESPEED_API_KEY` set (D-143).

## Deferred to the full plan (§0.3)
- ~~i18n proposal (D-031)~~ (proposed in Part 1), account linking + risks (D-032), §17.2 PAYMENT PLAN with cited provider docs (D-036), RUM / `useReportWebVitals` proposal (D-039), tooling + MCP proposals and `docs/AUDITS.md` (D-041), ~~`.nvmrc`/`engines` (D-027)~~ (Part 1), cookie consent + Lighthouse cost (D-046), analytics with/without audit (D-046).

## Watch list
- ESLint 10 (D-129): at every milestone check eslint-config-next + eslint-plugin-react/-import/-jsx-a11y peer ranges; tell user when all allow ESLint 10.
- 7-day rule (D-131): re-check every pinned version before install.
- Notify when `typescript-eslint` supports TypeScript 7 and ESLint plugins (react, import, jsx-a11y) support ESLint 10 (D-009).
- ~~Zustand `persist` hydration check~~ done in Part 2c (skipHydration + rehydrate after mount).
- Vercel: exact Node minor can differ between build and function runtime; confirm `engines` `>=26.14.0` is satisfied on Vercel at first deploy (D-027).

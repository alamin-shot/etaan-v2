# PROGRESS

## Status
FULL PLAN APPROVED (Parts 1–6, D-115). Waiting for go-ahead on Milestone 0 (scaffold).

## Done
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
- Nothing in progress. Next: Milestone 0 scaffold (on approval of install list).

## Next
- Milestone 0 (scaffold) → Milestone 1 (design tokens + all ui/ components, D-113).

## Open questions
M0 confirmations (install group B, prettier 3.10.2, manual scaffold). Later: alert email transport (milestone 5).

## Deferred to the full plan (§0.3)
- ~~i18n proposal (D-031)~~ (proposed in Part 1), account linking + risks (D-032), §17.2 PAYMENT PLAN with cited provider docs (D-036), RUM / `useReportWebVitals` proposal (D-039), tooling + MCP proposals and `docs/AUDITS.md` (D-041), ~~`.nvmrc`/`engines` (D-027)~~ (Part 1), cookie consent + Lighthouse cost (D-046), analytics with/without audit (D-046).

## Watch list
- Notify when `typescript-eslint` supports TypeScript 7 and ESLint plugins (react, import, jsx-a11y) support ESLint 10 (D-009).
- ~~Zustand `persist` hydration check~~ done in Part 2c (skipHydration + rehydrate after mount).
- Vercel: exact Node minor can differ between build and function runtime; confirm `engines` `>=26.14.0` is satisfied on Vercel at first deploy (D-027).

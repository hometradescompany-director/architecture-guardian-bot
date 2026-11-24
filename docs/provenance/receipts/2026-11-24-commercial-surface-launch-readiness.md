# 2026-11-24 — Commercial presentation layer and launch readiness

## Built
Routes: `/` (landing), `/catalog` (former index; `?q=` text search + `?f=` filter), `/collections`, `/collections/$slug`, `/pricing`, `/connect`; `/artifact/$name` unchanged (back link now `/catalog`); `/account` shows access state (free evaluation, no paid access). Data: `src/lib/commerce.ts` (public metadata projection referencing catalog names); `releasesFor()` in `src/lib/foundry.ts` reads only `release.json` metadata. Test: `tooling/commerce/commerce.test.ts`.

Not changed: `/mcp`, bearer auth, two-slot rotation, URI allowlists, generated server-only projection, plugin bytes, canonical skills, catalog JSON, licensing.

## Billing / secrets inspection (names only)
Present: `CAUSALITY_GUNDAM_MCP_TOKEN`, `GITHUB_API_KEY`, `LOVABLE_API_KEY`, `LOVABLE_CRON_SECRET`. No payment provider secret or dependency. Billing absent.

## Launch blockers
1. Billing: no payment provider configured.
2. Entitlements: no account→plan access record; sign-in grants nothing paid.
3. Delivery/download: only `system-architect` 2.0.0 (atlas) has an exported release; no download or per-account delivery service.
4. Distribution: Causality Gundam MCP verified via SDK client only; ChatGPT/OpenAI connection and Scan Tools import unverified.
5. Rights: all three collections `pending_owner_review`.
6. Prices: A$39 / A$149 proposed; one-off price unset.
7. Source restoration: `hometradescompany-director/architecture-guardian-bot#1` (head `0a3dadaf1349cfb774dc89fb09a80c9003954272`, base `257ba7a`) is OPEN with an unresolved mixed string/object dependency rendering finding and hosted checks failing without steps. Its 452 files / 104 skill directories are NOT in this catalog and were not merged or released here.

## Known baseline failures (unchanged)
Observed this run: Foundry main suite 10/11 — remaining FAIL `structure: all skills valid` (memory-suite drafts lack Stop conditions / Pressure test sections; canonical, not rewritten). Doctrine lint 0 errors this run (the earlier `spatial-interface` error did not reproduce; its authored source is still absent — see 2026-10-07 receipt). Other results: commerce 6/6, auth 5/5, MCP 36/36 (incl. payload check + build), Holonata 253/253, typecheck clean, desktop+mobile browser walk of / → /catalog search → /artifact, collections, pricing, connect, /account→/auth redirect with no page errors.

## Next bounded slice
Owner records rights review + one-off price for Architecture Guardian; choose payment provider; design an entitlement record keyed to the Atlas-owned user identity (no local profile copy) before any checkout.

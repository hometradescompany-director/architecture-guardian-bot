# Skills Foundry — build roadmap

## Done when every line is checked

- [x] Preserve Hub Architecture Creator lineage in provenance docs
- [x] Convert project identity to Skills Foundry (README, package name, metadata)
- [x] Foundry architecture + convention docs
- [x] Re-home and strengthen `system-architect`
- [x] Author the remaining 11 skills
- [x] Catalog sidecars for every artifact
- [x] Target profiles: atlas, htc-hub, harmony-hub, generic
- [x] `tooling/doctrine-linter`
- [x] `tooling/skill-exporter`
- [x] `tooling/validation` structural + fixture harness
- [x] Foundry viewer index route
- [x] Skill detail route
- [x] Run validation, linter, exporter, fixtures — 11/11 passing
- [x] Run production build; fix what it surfaces — builds clean, viewer verified in browser
- [x] Final architectural pressure test — see `docs/architecture/foundry-architecture.md`
- [x] Completion report

## Deliberately not done

- [x] GitHub repository created and pushed — `hometradescompany-director/skills-foundry` (private), commit `66f325c`, 159 files. `.agents/skills/` preserved; `.git`, `.wrangler`, `.workspace`, `.claude`, `.lovable`, secrets, and build/cache excluded.
- [x] 2026-10-05 reconciliation: pulled repo `main@055dccb` (171 repo-only files: memory-suite skills, Causality Gundam plugin, Holonata engine + 253 tests, ops docs, CI). Kept Lovable-only: newer `@lovable.dev/vite-tanstack-config`, favicon, this roadmap. Skipped `tsconfig.tsbuildinfo` (build artifact).

## Open (upstream, repo-side)

- [ ] 8 memory-suite skills (`atlas-*`, `semantic-gravity`) fail structural validation: missing worked example / pressure test / stop conditions sections and behaviour fixtures. Byte-identical to the canonical Gundam plugin, which also lacks them — blocked on owner authoring in the plugin (receipt: `docs/provenance/receipts/2026-10-07-baseline-failure-reconciliation.md`).
- [x] 2026-12-15 `spatial-interface` authored source supplied by the owner and registered as a draft catalog artifact, with `dependency-triage` and `atlas-hardening`; `system-architect` workspace copy compared and found drifted from canonical 2.0.0, left unchanged (receipt: `docs/provenance/receipts/2026-12-15-workspace-skill-catalog-reconciliation.md`).
- [ ] System Architect owner V2: not identified among the four available texts; waits on the owner's file or its hash (receipt: `docs/provenance/receipts/2026-12-16-system-architect-v2-identification.md`).
- [ ] System Architect before/after evaluation: prepared in `tooling/evaluations/system-architect/`, not run; waits on owner approval of a model run and of which candidate arms to include.
- [x] 2026-10-06 Causality Gundam MCP adapter at `/mcp` (stateless, bearer-gated, read-only, 19 tests).
- [x] `CAUSALITY_GUNDAM_MCP_TOKEN` provisioned as a server-only secret; app published; live `/mcp` endpoint verified 2026-10-06 with the official MCP SDK client (auth, tools, skills extension, resources, digests). Connection values recorded in `docs/integrations/causality-gundam-mcp.md`. Remaining: the OpenAI account connection and Scan Tools import itself (owner action, not performable from here).

## Shared user profiles across Atlas projects
- [ ] Shared profiles (display name, avatar) across Atlas projects — blocked: needs a decided owning project/backend and a contract; Skills Foundry must not keep a duplicate profile copy.

## 24 November 2026 — commercial surface

- [x] Landing, catalog search, collections, proposed pricing, connect and account access state (receipt: `docs/provenance/receipts/2026-11-24-commercial-surface-launch-readiness.md`).
- [x] Free System Architect evaluation kit, public-doc allowlist and premium roadmap correction (receipt: `docs/provenance/receipts/2026-11-24-evaluation-kit-and-public-boundary.md`).
- [ ] Paid launch requires billing, entitlements, per-customer delivery, rights review and pricing.

## 24 November 2026 — replacement GitHub source reconciliation

- [x] Reconcile original `skills-foundry@8d04f875697ea2140603323529ad74e379cfe856` into the Lovable-connected `architecture-guardian-bot`, based on `257ba7a67096e406aebd938b8b928a1d4baba8b7`.
- [x] Import 452 missing authored/released source files; omit only upstream `tsconfig.tsbuildinfo` as a build cache.
- [x] Preserve the replacement's project/backend configuration, auth, MCP adapter, private-skill exclusions, patched dependencies/lockfile, Google styles, favicon and existing release timestamp.
- [x] Bring forward the new Holonata math-shelf export, corpus extraction and Convergence Forge validation, and the expanded skills/catalog/harvest corpus.
- [ ] Merge the recovery PR and verify Lovable ingests that commit; no production or database changes are implied.

Exact attribution, overlapping-file decisions and executed checks are in `docs/provenance/receipts/2026-11-24-skills-foundry-source-import.md`. Earlier completion checkboxes and validation counts above remain historical evidence, not certification of the expanded corpus.

## 25 November 2026 — approved evaluation journey restoration
- [x] Inspect approved commits `2392f88` and `f42cdbb` against current source; reproduce catalog and download 404s.
- [x] Restore approved public product pages and immutable generic System Architect kit, preserving current SEO, authentication, backend configuration and canonical sources.
- [x] Verify exporter reproducibility, public-document allowlist, served-browser private payload exclusion, 36 affected tests and ten desktop/mobile download clicks.
- [x] Save dated provenance receipt and bounded restoration for commit without deploying.
- [ ] Rerun the existing compiled-browser MCP exclusion test when `.output/public` is available from a production build; the harness reports build OK but does not leave that directory here. Served HTML/JavaScript exclusion passed independently; no deployment authorised.

## 25 November 2026 — SEO corrections
- [x] Verify stale findings against current source and refresh foundation checks.
- [x] Add descriptive leaf metadata, self-referencing public canonicals, and demote displayed documentation headings without changing canonical files.
- [x] Add router-derived public sitemap and robots reference; exclude auth, reset, account and MCP paths.
- [x] Verify preview sitemap (107 unique public URLs, HTTP 200, no auth/reset/account/MCP entries or invented lastmod), artifact single H1 and self-canonical, homepage metadata and signed-out account redirect; 10 SEO/auth tests passed and automatic build reported OK. Corrections await publication for the live site.

## 26 November 2026 — licensed evaluation and metadata custody
- [x] Include the authoritative licence and install reference in a reproducible new evaluation archive; preserve canonical skill hashes and the historical download URL.
- [x] Remove detailed artifact metadata (provenance, dependencies, validation and release records) from public pages and browser data; retain public names and summaries. Access fails closed; sign-in is not payment.
- [ ] Enable verified paid-account retrieval once a real billing/entitlement authority is connected; blocked by absent billing, not replaced with a fake paid flag.
- [x] Verify desktop/mobile real downloads, exact licence/source bytes, and anonymous/free-account metadata exclusion; save receipt and commit without publication. Focused tests 30/30; MCP 35/36 (compiled-browser output unavailable), automatic preview build OK.

## 26 November 2026 — HTC Hub architecture assessment
- [x] Add a signed-in proposed-change review with streamed AI Gateway assessment, suggested existing-functionality searches and extension recommendation.
- [x] Keep the canonical System Architect procedure and HTC Hub spine server-side; label supplied evidence as unverified and never imply repository inspection.
- [x] Test authentication, bounds, partial streaming, cancellation and durable gateway pause behavior; verify a real signed-in review on desktop/mobile. 41 affected tests passed; actual model roundtrip completed.
- [x] Record evidence and commit without deployment; preserve paid-only metadata and MCP custody.

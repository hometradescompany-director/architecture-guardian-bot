# System Architect evaluation journey restoration

Recorded 25 November 2026. User authorised restoring the previously approved download and public product pages without deployment. System Architect shaped the architecture gate recorded in `docs/commercial/restoration-plan.md`.

## Source custody and scope

- Starting local HEAD: `fe6aa78`; clean worktree before this request.
- Inspected approved commits `2392f88bebbe6b630fc5f24c544f6fd33c27dd95` and `f42cdbbb5d542aa7f3a62d17c4b3d904427e565b`. Both remain accessible in local history, but the current catalog route and evaluation archive returned HTTP 404.
- Recovered only the approved commercial presentation, evaluation tooling, generic release and archive. No whole-tree restoration, history rewrite or remote reconciliation.
- Preserved current artifact SEO/canonical links, heading hierarchy, router-derived sitemap, authentication and account guards, expanded catalog and canonical skill files, MCP implementation and payload, platform configuration, dependencies and lockfile.
- Catalog search uses the existing Zod dependency instead of importing the historical absent Zod adapter. Optional search input preserves navigation without requiring default query values on every link.
- Public body imports now explicitly name 12 reviewed skills and three tooling READMEs. New/imported skills remain metadata-only. String/object dependencies normalize at rendering time without catalog edits.
- Causality Gundam remains private, with all eight lifecycle states unchanged; future premium delivery remains gated by validation, rights/terms and per-customer access. Packaging the owner's work requires no additional implementation authorisation.

## Actual evaluation delivery

Fixed static path: `/downloads/system-architect-2.0.0-generic-evaluation.tar.gz`.

Restored byte-for-byte from approved `f42cdbb`. Includes exactly the three canonical skill files, exact generic `release.json` and `INSTALL.md` outside hashed content. No private skill, arbitrary-file endpoint or archive codec.

Canonical content hash: `sha256:90587c41e4af2ee9c788f95a5cad2c48b8854338e41c742bd69d538acb1f9076`.

## Verification and precise limitations

| Check | Result |
| --- | --- |
| `node tooling/evaluation-kit/build.mjs --check` | Exit 0; restored archive reproduces from committed release and current canonical bytes |
| `bun test tooling/commerce tooling/evaluation-kit tooling/auth tooling/seo` | Exit 0; 36 passed, 0 failed |
| `bun tooling/mcp/generate-causality-gundam-payload.mjs --check` | Exit 0; 8 canonical skills and 10 resources match |
| `bun test tooling/mcp` | Exit 1; 35 passed, 1 unavailable compiled-browser check: `.output/public` does not exist. Test retained unchanged, not skipped or weakened |
| Served-browser privacy check | Exit 0; 21 actual local HTML/JavaScript responses exclude 92 unreviewed/private canonical markers |
| `bun test tooling/holonata` | Exit 0; 264 passed, 0 failed |
| `bun tooling/validation/run-all.mjs` | Exit 1; 14/16 checks passed, failures listed below |
| Existing exporter CLI with `system-architect --target generic` | Exit 0; same canonical content hash; temporary export discarded |
| Automatic harness build/typecheck | Latest entries `2026-11-25T23:49:15Z` and `23:50:11Z`: build OK. No manual build/typecheck invoked |
| Desktop/mobile browser flow | Exit 0; real download clicks on homepage, pricing, Architecture Guardian, Connect and System Architect artifact, ten downloads total, archive/source/file-list/release/hash equality; single H1 and metadata, no page overflow or page errors |
| Navigation/security | Catalog search/filter and artifact navigation pass; private artifact has no body; unknown download 404; unauthenticated MCP 401; account redirects to sign-in |
| Search discovery | Sitemap HTTP 200 includes restored catalog, collections, pricing and Connect |

The historical dependency test initially failed because it compared canonical JSON formatting to pretty-printed JSON. Fixed the test to assert object nonmutation and original file bytes, without reformatting catalog files. Browser verification reproduced Connect overflow on mobile; a minimum-width constraint fixed it and the same full flow passed fresh.

Full Foundry remaining failures:
1. `structure: all skills valid`: existing missing sections/fixtures in `atlas-continuity`, `atlas-episodic-memory`, `atlas-heartbeat`, `atlas-memory-witness`, `atlas-procedural-memory`, `atlas-semantic-memory`, `atlas-working-memory`, `semantic-gravity`, and `breathalyzer`. No canonical source edits or promotion.
2. `Convergence Forge: synthetic stack ancestry and duplicate candidate`: test invokes `git init --quiet -b main`, refused by platform repository policy. No bypass attempted.

The full Foundry runner regenerated only the existing Atlas release timestamp; restored that unrelated drift before committing. Generic release and archive remain exact approved artifacts. An initial MCP payload-check invocation with Node failed because that existing script requires Bun; rerunning with its supported Bun runtime passed.

No production publish, custom-domain change, secret operation, paid entitlement, rights grant or OpenAI import performed. Existing production remains unchanged. Compiled-browser isolation remains explicitly unverified here until build artifacts are available; the independent served-browser privacy check passed.
# Receipt — evaluation kit, public-document allowlist, commercial copy correction (2026-11-24)

Base: `2392f88`. Not deployed.

## Changes
- Commercial doctrine: removed "never sold"/blanket exclusion. Causality Gundam is a planned premium suite (`PREMIUM_ROADMAP`), gated by validation (all eight remain `draft`), rights/distribution-terms review, and per-customer authenticated access. Bodies remain server-only.
- Free evaluation kit: `node tooling/skill-exporter/index.mjs system-architect --target generic` → exit 0, `sha256:90587c41e4af2ee9c788f95a5cad2c48b8854338e41c742bd69d538acb1f9076` (same content hash as the Atlas release; no source edits). Packed by `tooling/evaluation-kit/build.mjs` (GNU tar, deterministic; `--check` re-validates via exporter and byte-compares). Download: `/downloads/system-architect-2.0.0-generic-evaluation.tar.gz`, archive sha256 `3604514bb7f37762a408097bca1a8c7141cdd567b28de6edccf7c4f739144dd2`. Entries: INSTALL.md, release.json, skill/SKILL.md, skill/agents/openai.yaml, skill/references/spine-placement.md.
- Customer copy: pricing shows "available now"/"coming soon" with provisional AUD; internal launch blockers moved to `docs/commercial/product-plan.md`. Homepage count = tested + released only.
- Connect: tested export command; exporter targets labelled as Foundry profiles; Codex plugin package distinguished; fixed production MCP URL, with preview address shown separately and a preview sign-in warning.
- Public bundle: explicit allowlist (`src/lib/public-docs.ts`, 12 skills + 3 tooling READMEs) with literal per-skill globs; no wildcard.
- Dependencies: `src/lib/dependencies.ts` renders string or object entries; canonical JSON untouched; missing fields stay `unknown`.

## Executed checks
- `bun test tooling/commerce tooling/evaluation-kit tooling/auth` → 30 pass, 0 fail.
- `bun run test:mcp` (payload --check + build + suite) → exit 0, 36 pass.
- `tsc --noEmit` → exit 0.
- Build probe: temporary `.agents/skills/zz-unreviewed-probe` with sentinel → build exit 0, 0 sentinel hits in `dist/`; probe removed. Public System Architect references still bundled.
- Browser (desktop 1280, mobile 390): `/`, `/catalog?q=architect`, `/artifact/system-architect`, `/collections`, `/collections/architecture-guardian`, `/pricing`, `/connect` load; `/account` redirects to `/auth?redirect=%2Faccount`; no page errors. Download clicked on both sizes; saved file sha256 equals the committed archive. Unknown `/downloads/atlas-continuity.tar.gz` → 404.
- Not rerun: Holonata and full Foundry suites (untouched areas); known Foundry baseline failures unchanged.

## Remaining (paid launch)
Checkout provider, entitlement records, per-customer paid delivery, one-off price, rights/distribution-terms review for third-party material, Causality Gundam validation out of draft, restoration PR #1 still unmerged, OpenAI connector import unverified.

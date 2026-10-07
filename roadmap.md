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

- [ ] 8 memory-suite skills (`atlas-*`, `semantic-gravity`) fail structural validation: missing worked example / pressure test / stop conditions sections and behaviour fixtures. Fix in the repo, not here.
- [ ] `.workspace/skills/spatial-interface` is a platform projection with no authored counterpart — needs authoring in `.agents/skills/` or removal from Workspace Skills settings.
- [x] 2026-10-06 Causality Gundam MCP adapter at `/mcp` (stateless, bearer-gated, read-only, 19 tests).
- [x] `CAUSALITY_GUNDAM_MCP_TOKEN` provisioned as a server-only secret; app published; live `/mcp` endpoint verified 2026-10-06 with the official MCP SDK client (auth, tools, skills extension, resources, digests). Connection values recorded in `docs/integrations/causality-gundam-mcp.md`. Remaining: the OpenAI account connection and Scan Tools import itself (owner action, not performable from here).

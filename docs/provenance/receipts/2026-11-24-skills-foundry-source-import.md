# Skills Foundry source import — 24 November 2026

## Request and pinned inputs

The owner requested a pull request importing the original Skills Foundry source into the replacement GitHub repository created after Lovable lost its original connection.

| Input | Repository | Commit | Git tree |
| --- | --- | --- | --- |
| Original source | `hometradescompany-director/skills-foundry` | `8d04f875697ea2140603323529ad74e379cfe856` | `adacb6044fb358d783a1b2e97ae238a11e0d1539` |
| Replacement project | `hometradescompany-director/architecture-guardian-bot` | `257ba7a67096e406aebd938b8b928a1d4baba8b7` | `1673fc71b626eeb5da83a78a7e46a098a60cc817` |

The original source has 782 tracked files. The replacement had 363: 313 byte-identical shared files, 16 differing shared files and 34 replacement-only files. The original had 453 missing paths. This import restores **452** of them; the sole omission is upstream `tsconfig.tsbuildinfo`, an ignored compiler cache.

Both inputs were read through their authorized GitHub connection. All **816 distinct downloaded blobs** were checked against Git's `sha1("blob " + byteLength + NUL + bytes)` before reconciliation. The source tree was re-read by its exact tree SHA and matched the enumerated snapshot. No source-system identity, authorship, lifecycle or evidence metadata was promoted by the import.

## Reconciliation

This is a source snapshot import on a normal descendant of the replacement project's existing main. The original repository and its commit history remain intact; its history is attributed by the immutable input above rather than rewritten into unrelated Lovable history. This does not establish an ongoing mirror between repositories.

The restored paths include 250 skill/reference/interface files, 84 catalog files, 24 documentation files, five release files, two research files, one Holonata implementation and 86 tooling/fixture files. The resulting authored corpus has **104 skill directories**, including drafts with their original standing.

| Differing path | Decision and reason |
| --- | --- |
| `.gitignore` | Retain replacement, including `*.tsbuildinfo`. |
| `AGENTS.md` | Retain latest replacement instructions for private MCP payload custody, auth and shared-profile ownership. The auth instruction added in `257ba7a` during inspection is preserved. |
| `package.json`, `bun.lock` | Retain replacement authentication/MCP dependencies and patched TanStack pins; no downgrade or dependency regeneration. |
| `public/favicon.ico` | Retain replacement branding. |
| `releases/system-architect/2.0.0/atlas/release.json` | Retain replacement's immutable release receipt. The sole input difference is `generatedAt`; content hash and other metadata match. |
| `src/lib/foundry.ts` | Retain replacement's exclusions of private `atlas-*` and `semantic-gravity` bodies from viewer globs. |
| `src/routeTree.gen.ts`, `src/routes/__root.tsx`, `src/start.ts`, `src/styles.css` | Retain replacement's routes, patched error props, auth attachment, account UI, Google styles and CSRF boundary. |
| `src/lib/holonata/index.ts` | Import original's new `math-shelves` export with its implementation and tests. |
| `tooling/validation/run-all.mjs` | Import original's Convergence Forge and corpus-extraction checks alongside their fixtures. |
| `plugins/causality-gundam/README.md` | Import original's infrastructure-consumption guidance and provenance links. |
| `README.md` | Bring forward original's newer source description, then accurately describe the replacement connection, account/MCP integration and this reconciliation. |
| `roadmap.md` | Preserve replacement history and append this source reconciliation. Older completion claims remain historical. |

All replacement-only authored files remain present. Its `.env`, `.lovable/`, Supabase/Drizzle setup and account/auth source are unchanged. The generated server-only MCP payload is regenerated with the existing generator because its packaged plugin README changed; the eight canonical skill bodies are unchanged. The existing MCP test now scans `.output/public`, emitted by the retained build configuration, and requires JavaScript assets to exist before scanning. Previously it failed against obsolete `dist/client`, despite a successful build.

## Executed verification

Runtime: Node **24.22.3**, Bun **1.4.5**.

| Command/check | Observed result |
| --- | --- |
| `bun install --frozen-lockfile --ignore-scripts` | **523 packages installed**, exit 0; committed manifest and lock unchanged. Install scripts were explicitly disabled. |
| `bun run typecheck` | Exit 0. |
| `bun run build` | Exit 0; browser and server production output generated locally. No deployment. |
| `bun test ./tooling/holonata ./tooling/auth` | **269 passed, 0 failed**, 44 files, 841 assertions. |
| `bun tooling/mcp/generate-causality-gundam-payload.mjs --check` | Matches canonical input: eight skills, ten export resources, plugin v0.2.0. |
| `bun test ./tooling/mcp` | **36 passed, 0 failed**, including actual built-browser private-payload exclusion, auth/refusal, rotation, protocol and digest fidelity; 443 assertions. |
| `node tooling/doctrine-linter/index.mjs .` | **0 errors, 0 warnings, 21 informational findings**, exit 0. |
| `node tooling/validation/run-all.mjs` on pinned original and reconciled candidate | Both **15/16**, exit 1. Structural findings are identical between inputs; no regression hidden or waived. |

The aggregate failure contains **30 inherited structural findings across nine skills**: the eight memory-suite skills and `breathalyzer`. The exact original and candidate `validateAll` results, including all problem strings, were compared and matched. New Convergence Forge/corpus checks and all other aggregate checks pass. The existing aggregate exporter rewrites the legacy release timestamp locally; the replacement's original immutable receipt was restored byte-for-byte after the test and before publication. Imported claims about fixture or release standing retain their original scope; an import does not certify every draft skill.

These are local executed results. Hosted checks must be read at the PR's actual head; a local result is not a claimed hosted run. Merging this PR and observing Lovable ingest its commit are separate from creation of the reviewable import. No live auth-provider sign-in, deployed MCP request, migration, production deployment, secret change, force-push or original-repository write was performed.

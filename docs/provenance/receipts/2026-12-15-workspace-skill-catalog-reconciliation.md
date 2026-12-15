# Receipt — workspace skill catalog reconciliation (2026-12-15 UTC)

Authorised by: Jarrod Cobb (Endless Technologies), workspace owner. Owner's local
date: 16 Dec 2026. Scope: register three workspace skills as draft catalog
identities and compare the fourth with its existing canonical record. This is a
registration and harvest. It is not a release, promotion, publication or distribution
approval. Starting commit: `7a1b0ab`.

## Four catalog slugs

| Slug | Catalog state after this pass | Change |
| --- | --- | --- |
| `spatial-interface` | 0.1.0, draft, `pending_export` | New |
| `dependency-triage` | 0.1.0, draft, `pending_export` | New |
| `atlas-hardening` | 0.1.0, draft, `pending_export` | New |
| `system-architect` | 2.0.0, released | Unchanged: skill files, catalog sidecar and both release projections untouched |

Each appears once in `src/lib/public-catalog.generated.json` (109 entries, was 106),
which carries name, display name, class, version, lifecycle and targets only.

## Import verification (what was read, not a test result)

Reported by the owner, not independently verified here: workspace id
`s9zBIndvr92RAZzRVK9P`; create receipts `1797362796363749` (dependency-triage) and
`1797362799650517` (atlas-hardening); author Jarrod Cobb.

Verified in this pass by reading the installed workspace copies:

| Skill | Supplied snapshot sha256 | Installed workspace copy sha256 | Comparison |
| --- | --- | --- | --- |
| `spatial-interface` | `4b24ff50…a776eb9123` | `4b24ff50…a776eb9123` | Byte-identical |
| `dependency-triage` | `33036c65…1828b2d6` | `71e730bb…ab036017d` | Identical except three platform-added frontmatter lines (`metadata`, added-by Jarrod Cobb, added-at 2026-12-15) |
| `atlas-hardening` | `290bace2…0818aa81` (SKILL.md) | `e5a5fe95a7c9b3b9ac733e128cfe9209c0785ea0066556d1cdfc18c73abda5a5` | Workspace copy is the single-file portability form: platform metadata, an added author line, three reference links reworded to "appendix below", references inlined. Appendix text was not compared line by line with the reference files |
| `system-architect` | none supplied | `b3707ce6…e5ec722013` | See drift below |

Supplied reference files stored byte-for-byte in `atlas-hardening/references/`:
`dependency-triage.md` `7ba63964…8acaddf3`, `lifecycle.md` `8da0692b…976d3c6316`,
`receipt.md` `79b49034…823542be`.

Foundry `SKILL.md` files (supplied text as an exact prefix, plus the derived
section): `dependency-triage` `1610008e…e98b4af`, `atlas-hardening`
`be6bbeda…eff4e34`, `spatial-interface` `1edd570b…434108c`.

## System Architect workspace comparison

| | Canonical (this repository) | Installed workspace copy |
| --- | --- | --- |
| Version and status | 2.0.0, released | Not stated in the file |
| `SKILL.md` sha256 | `71fea676…f51b2b28` | `b3707ce6…e5ec722013` |
| Length | 138 lines, plus `references/spine-placement.md` | 77 lines, no reference file |
| Description | Project-agnostic gate on architectural change | "Architecture gatekeeper for Atlas…" |
| Release content hash | `sha256:90587c41…cb1f9076` (atlas and generic) | Not a release projection |

Finding: **drift**. The workspace copy is an Atlas-specific variant. It does not
match the canonical source, and it does not match the two earlier exported documents
in the owner's Files either. Which side is newer, and where the workspace variant was
authored, is `unknown`. Nothing was replaced, downgraded or overwritten on either
side. `catalog/system-architect.json` still records consumers as `not_searched`; it
was left as is so the released record is not edited by this pass.

Next state (owner decision): keep the workspace variant as a target-specific
activation, or replace it with an export of canonical 2.0.0 for the Atlas target.

## Derived additions

Foundry validation requires a worked example, pressure test and stop conditions in
`SKILL.md`. Each new skill ends with one section, "Foundry structural additions
(derived, not source)", containing synthetic content written at registration. It is
not source text and not observed execution evidence. The three fixtures were also
written at registration. No behavioural, model or field test of any of the three
skills has been run.

## Classification

The owner described the four as Class 2/3. Search for `class 2`, `class 3` and
`classification rubric` in this repository: `searched_no_match`. No per-skill grade
was assigned.

## Custody

None of the three new skills was added to `src/lib/public-docs.ts`, to the literal
import list in `src/lib/foundry.ts`, to `public/`, or to `releases/`. A production
build was searched for distinctive phrases from each body: 0 files matched. The four
preview artifact pages returned 200 with no body text.

Correction made during this pass: an exporter command run by mistake created
untracked `releases/` folders for the three new skills. They were deleted before
commit; no release exists for them. `bun run test` also rewrote the timestamp in
`releases/system-architect/2.0.0/atlas/release.json`; that file was restored.

## Validation (fresh)

| Command | Exit | Before | After |
| --- | --- | --- | --- |
| `bun run test` | 1 | 13/16 | 13/16; the three new skills raise no structural problem; exporter check 98 exportable (was 95) |
| `bun run doctrine:lint` | 1 | 1 error | 1 error, same one |
| `bun test tooling/commerce tooling/seo tooling/evaluation-kit` | 0 | not run | 46 pass, 0 fail |
| `bun tooling/commerce/generate-public-catalog.mjs --check` | 0 | | no drift |
| `bun run build` | 0 | | passed |

Failures that predate this pass and were not touched:

1. `structure: all skills valid` — the eight memory-suite skills and `breathalyzer`
   lack required sections and fixtures.
2. `Convergence Forge` fixture — the sandbox refuses `git init`.
3. Repository lint — `rls-without-policy` on
   `drizzle/migrations/0000_architecture_review_gateway_pause.sql`.

Not run: MCP and Holonata suites (no file they cover changed), typecheck as a
separate command. Not done: publication, GitHub push, any export or release.

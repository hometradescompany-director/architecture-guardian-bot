# Receipt — baseline Foundry failure reconciliation (2026-10-07)

Authorised by: Jarrod Cobb. Scope: the two baseline failures in `bun run test` (9/11).
Outcome: **no repair applied**. Both root causes were traced; neither has an
evidence-grounded fix available from this environment. No test, linter rule,
canonical skill, lifecycle status or workspace projection was changed.

## Failure 1 — memory-suite structural sections (check `structure: all skills valid`)

Affected (8): `atlas-continuity`, `atlas-episodic-memory`, `atlas-heartbeat`,
`atlas-memory-witness`, `atlas-procedural-memory`, `atlas-semantic-memory`,
`atlas-working-memory`, `semantic-gravity`.

Exact findings: missing `Pressure test` (8), `Worked example` (8), `Stop conditions`
(atlas-continuity, atlas-memory-witness, semantic-gravity), and behaviour fixtures at
`tooling/validation/fixtures/<name>.json` (8). Required by
`docs/conventions/skill-authoring.md` ("Required content") and enforced by
`tooling/validation/validate-structure.mjs`.

Lineage evidence: each `.agents/skills/<name>/SKILL.md` is byte-identical to
`plugins/causality-gundam/skills/<name>/SKILL.md` (the canonical Causality Gundam
v0.2.0 payload served by `/mcp` with published hashes). SHA-256:

| Skill | sha256 |
| --- | --- |
| atlas-continuity | 9a276d4642b5c55ac3f83436af336670b785dd1d3192e7d8553020a990fab131 |
| atlas-episodic-memory | 61a748877c19b7578e92c9201a250fbac6693af5a5c79de842f6a873eb650285 |
| atlas-heartbeat | 2718355f1e253750bb3103cca52d54055f9aa14682d52f99872fb12640d6408a |
| atlas-memory-witness | 718359d85f7eb935f7cb0854458b5c6cc970a51a7ca938d58709a991c41393b4 |
| atlas-procedural-memory | 6b6979ac714acfc3f5756b917759667fc4d1839511c9eb890f2b4a5605e543c9 |
| atlas-semantic-memory | 3960de12812c4dcd5d8491f1f6fd95185d6e6d7380a20edf92ae32ae3f68b873 |
| atlas-working-memory | d481204158abd35a5931531716cf0fea9553bd829f0858a637d07cff07b290a9 |
| semantic-gravity | 458f48a752812c65e3f4525399aff1636cb48f20e913d6f4f559ce79bd56edbb |

Why no repair: the only proven lineage source (the plugin) lacks the same sections,
so there is nothing to restore. Writing new examples, pressure tests or fixtures would
invent doctrine; editing either copy would also break plugin/MCP hash fidelity.
Catalog entries already say `lifecycleStatus: draft` and `tests.status: not_run`,
which is accurate. No existing rule exempts drafts from structural validation, so the
check was not narrowed.

Typed state: worked example / pressure test / stop conditions source —
`searched_no_match` (searched: authored tree, plugin payload, `docs/architecture/atlas-memory-suite.md`, harvest record).
Upstream OpenAI-side predecessor package — `inaccessible` (per catalog lineage notes).

Next state: the owner (or the Gundam plugin's owner) writes the sections and
fixtures in the canonical plugin, bumps the plugin version, regenerates the MCP
payload, and mirrors the files to `.agents/skills/`.

## Failure 2 — `spatial-interface` (structure check and `linter: Foundry repository has no error findings`)

Exact finding: `.workspace/skills/spatial-interface/SKILL.md` has no counterpart in
`.agents/skills/` (`authored-in-generated-tree`).

Evidence: `.workspace/` is git-excluded and reset from the workspace skills repo on
every message; it is managed from Settings > Skills, not by this repository.
Repo-wide search found `spatial-interface` only in `roadmap.md`. No harvest record,
catalog entry, plugin copy or Git history holds an authored source.

Why no repair: authoring a counterpart from the activated copy would treat a
projection as source, which the Foundry forbids, and copy doctrine whose owner is not
recorded. Editing `.workspace/` is discarded on reset. No existing lifecycle rule
permits excluding workspace entries from the counterpart check.

Typed state: authored source — `searched_no_match`; owner/origin — `unknown`.

Next state (owner decision): either supply the original authored source with
attribution so it can be harvested into `.agents/skills/spatial-interface/` with a
catalog lineage entry, or deactivate it in Settings > Skills for this workspace.

## Validation run (fresh, this pass)

| Command | Exit | Result |
| --- | --- | --- |
| `bun run test` | 1 | 9/11 — the two failures above, unchanged |
| `bun run doctrine:lint` | 1 | 1 error (`spatial-interface`), 16 info |
| `bun run test:mcp` (payload check + build + tests) | 0 | 34 pass, 0 fail; build passed |
| `bun test ./tooling/holonata` | 0 | 253 pass, 0 fail |
| `bun tooling/validation/validate-causality-gundam.mjs` | 0 | manifest and 8 skills valid |
| `bunx tsgo --noEmit -p .` | 0 | clean |

Nothing was published.

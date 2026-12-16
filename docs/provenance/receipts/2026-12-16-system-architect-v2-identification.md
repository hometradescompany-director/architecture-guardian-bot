# Receipt — System Architect "V2" identification and evaluation preparation (2026-12-16 UTC)

Requested by Jarrod Cobb through the workspace assistant. Scope: private comparison
using only the evaluation kit, the installed workspace skill and Foundry materials
already present; prepare a synthetic before/after evaluation. Nothing was published,
deployed, sent, exported, installed or changed in any skill, catalog record or
release. Starting commit: `7e300cb`.

## Finding

**The owner's separately mentioned V2 is not identified.** Four distinct texts named
`system-architect` are available. One of them is confirmed as the archived 2.0.0
release. Whether any of them is the owner's V2 is `unknown`.

## The four texts (observed in this pass)

| # | Where | Earliest date observed | Lines | `SKILL.md` sha256 | Character |
| --- | --- | --- | --- | --- | --- |
| A | Git commit `9c66177`; also the owner's Files copy `system-architect-SKILL.md` | 2026-08-04 (commit); 2026-08-06 (Files) | 53 | `6a3a68a7ec0f20971bb107554f1064c3f444733bec40b82489db51621f1149c0` | HTC Hub gatekeeper, five pillars |
| B | Owner's Files copy `system-architect-atlas-SKILL.md` | 2026-08-28 (Files) | 77 | `09991a8ce9b9a92e61ac79a2fde75f4f6adc686edae4e1c46c31ada403851eec` | Atlas gatekeeper, wording generalised |
| C | Canonical `.agents/skills/system-architect/`, since git commit `a14ede7` | 2026-09-10 | 138, plus `references/spine-placement.md` | `71fea6766ef7ece8cea108fbf3cfa50813ce99ab9d5d7db4e39a08f2b51b2b28` | Project-agnostic gate with explicit procedure, worked example, stop conditions |
| D | Installed workspace skill | not recorded in the file | 77 | `b3707ce60646f9790d93866241f235eabb2d897c4ec792a1527424e5ec722013` | Atlas gatekeeper, Atlas-specific names |

Line counts are `wc -l`; C and D show as 139 and 78 in tools that count a final line
without a newline.

## Confirmed

- C is byte-identical in four places: the canonical source, the `atlas` release
  projection, the `generic` release projection, and `skill/SKILL.md` inside
  `public/downloads/system-architect-2.0.0-generic-evaluation-licensed.tar.gz`. The
  reference file matches in all four (`a2380f2e…1b4a2c6e`).
- `catalog/system-architect.json` and both `release.json` files label C as 2.0.0,
  released, content hash `sha256:90587c41…cb1f9076`, harvested 2026-09-10 from Atlas
  Project snapshot `02260d7e`, superseding "1.x (Hub Architecture Creator)".
- A is byte-identical between the first commit of the skill and the owner's Files copy.
- B and D are the same text family: eight differing lines. D names Atlas-specific
  paths and products and has one extra invariant (Heartbeat V4) that B lacks. B reads
  as a de-identified form of D or D as a later specialisation of B; which came first
  is `unknown`.

## Not established

- **That C is the owner's V2.** The "2.0.0" label was assigned in this repository at
  re-homing. The roadmap records that step as "re-home and strengthen". No record
  attributes the 2.0.0 text to a file the owner supplied, and the owner said the V2
  was never handed over. C has also been the content of the free evaluation kit
  in this repository since 2026-11-25.
- **That D is the owner's V2.** D is the copy attached to the owner's workspace, so
  it may be what "mine" refers to. It carries no version, date or author line.
- **Authorship of any of the four.** No file states an author. The catalog records
  "original authorship date unknown". No authorship claim is made here.
- **Order of B, C and D.** Only A's and C's commit dates and the Files timestamps of
  A and B were observed.

## Missing inputs

1. The owner's V2 file, or any one of: its sha256, its first ten lines, its line
   count, the date and place it was written.
2. Which the owner means by "my one": the installed workspace skill (D), or a file
   held elsewhere.
3. Atlas Project `.agents/skills/system-architect/SKILL.md` at snapshot `02260d7e`
   and its history — the stated harvest source of C. Not read: outside the
   authorised materials for this pass.
4. When and how D was installed in the workspace.

## Evaluation prepared

`tooling/evaluations/system-architect/` — synthetic repository, seven tasks, a
pre-registered answer key, a prompt packer and a deterministic scorer. Arms differ
only by one installed-procedure block. See its README for protocol and limits.

**Not run.** No model was called. There is no before/after result.

Custody: the harness holds no skill text. Candidate prompt packs are written outside
the repository only. D's body was read for comparison and not copied anywhere.

## Validation (fresh)

| Command | Exit | Result |
| --- | --- | --- |
| `bun test tooling/evaluations` | 0 | 7 pass, 0 fail (harness self-check on hand-written responses) |
| `run.mjs pack` for `baseline` and `canonical-2-0-0` to a temporary folder | 0 | 7 prompts each; pack inside the repository refused with exit 1 as designed |
| `bunx eslint tooling/evaluations/system-architect` | 0 | clean |
| `bun test tooling/commerce tooling/seo tooling/evaluation-kit` | 0 | 46 pass, 0 fail |
| `bun run test` | 1 | 13/16, unchanged from the 2026-12-15 receipt: same three failures (memory-suite structure, Convergence Forge `git init` refused, `rls-without-policy`) |
| `bun run doctrine:lint` | 1 | 1 error, the same `rls-without-policy` finding |

`bun run test` rewrote the timestamp in
`releases/system-architect/2.0.0/atlas/release.json` again; the file was restored and
is not part of this commit. Not run: MCP and Holonata suites (nothing they cover
changed). No application source changed.

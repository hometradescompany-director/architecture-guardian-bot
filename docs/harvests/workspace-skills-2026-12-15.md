# Harvest record — Lovable Atlas workspace skills, 2026-12-15

Authorised by Jarrod Cobb (Endless Technologies), workspace owner. This is a
registration of existing workspace skills into the Foundry catalog. It is not a
release, a promotion or a distribution approval. Date is UTC; the owner's local date
was 16 Dec 2026.

## Sources

| Source | Snapshot | Access | Standing |
| --- | --- | --- | --- |
| Lovable Atlas workspace skills (workspace `s9zBIndvr92RAZzRVK9P`, owner-reported) | `dependency-triage` create receipt `1797362796363749`; `atlas-hardening` create receipt `1797362799650517` (both owner-reported); `spatial-interface` `unknown` | Installed workspace copies read in this project's sandbox | Known for the file contents read; workspace id and receipts reported, not independently verified |
| Owner-supplied source snapshots (in the request) | SHA-256 values in the receipt | Decoded exactly from the request | Known |
| Account-level "native account skill" originals | `unknown` | Not readable from this project | `inaccessible` |

Nothing in the source was modified. Author of all three: Jarrod Cobb (owner-stated).

## Sweep coverage

Paths read: the four installed workspace skill files (`spatial-interface`,
`system-architect`, `dependency-triage`, `atlas-hardening`, one `SKILL.md` each); the
six supplied snapshot files; `catalog/`, `.agents/skills/`, `docs/provenance/`,
`roadmap.md`.

Paths not read: the workspace skills repository history; the account-level originals;
any other workspace or project where these skills may be active.

Search terms used: `spatial-interface`, `dependency-triage`, `atlas-hardening`,
`class 2`, `class 3`, `classification rubric`.

## Candidates

| Candidate | Source paths | Evidence class | Disposition | Reason |
| --- | --- | --- | --- | --- |
| `dependency-triage` | Supplied snapshot; workspace copy | `project_convention` (owner-supplied authored text) | Standalone skill, draft | Distinct trigger (multi-layer app failure diagnosis) and its own decision procedure; no existing catalog skill fires on it |
| `atlas-hardening` | Supplied snapshot with three references; workspace copy | `project_convention` | Standalone skill, draft | Distinct trigger (named repository issue through fix and PR); `convergence-forge` is read-only branch-stack reconciliation and `security-reviewer` audits posture |
| `spatial-interface` | Supplied snapshot; workspace copy | `project_convention` | Standalone skill, draft | Distinct trigger (spatial interaction changes); no existing catalog skill covers it |
| `system-architect` | Workspace copy | `observed_code` (file read) | Nothing new | Already canonical at 2.0.0, released; workspace drift recorded in the receipt only |

This was a registration of supplied authored text, not a repetition sweep. No claim
is made that these competencies were observed three times across unrelated areas.

## Dependencies detected

| Candidate | Requires | Portable? |
| --- | --- | --- |
| `dependency-triage` | Read access to evidence and the affected runtime's observable state | Yes, declared `generic`; no per-target fitness test run |
| `atlas-hardening` | A Git repository and issue; embedded copy of the dependency-triage method; names a Breathalyzer checkpoint | Yes, declared `generic`; no per-target fitness test run |
| `spatial-interface` | An existing spatial surface to inspect | Yes, declared `generic`; no per-target fitness test run |

## Candidates deliberately not made standalone

| Candidate | Disposition | Reason |
| --- | --- | --- |
| `atlas-hardening/references/lifecycle.md`, `receipt.md` | References inside `atlas-hardening` | Supplied as that skill's reference files |
| Workspace `system-architect` variant | Not registered | Would duplicate an existing canonical identity |

## Contradictions

| Topic | Source A says | Source B says | State |
| --- | --- | --- | --- |
| `atlas-hardening` layout | Supplied snapshot: three reference files, no author line | Workspace copy: one file, author line, inlined appendices | reconciled: owner directed the reference layout as original |
| `dependency-triage` text held twice | Standalone skill carries an author line | `atlas-hardening/references/dependency-triage.md` has none | contradictory in one line only; both kept as supplied |
| `system-architect` | Canonical 2.0.0: project-agnostic gate, 138 lines, one reference | Workspace copy: Atlas-specific gatekeeper, 77 lines, no reference | contradictory; canonical unchanged |
| Classification | Owner: "Class 2/3" for the four | Repository: no rubric found | `searched_no_match`; no grade assigned |

## Derived additions

Each of the three new `SKILL.md` files ends with a section titled "Foundry structural
additions (derived, not source)" holding a synthetic worked example, a pressure test
and stop conditions, because `tooling/validation` requires them. They are
interpretation written by the Foundry, not source text and not execution evidence.
The three fixtures are likewise authored at registration.

## Not elevated

Nothing recorded here is governing truth for the source workspace. This document
records interpretation. The Lovable Atlas workspace remains authoritative for its own
installed skills.

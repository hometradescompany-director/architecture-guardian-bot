# System Architect — before/after evaluation

Status: **prepared, not run.** No model has been given these tasks. There are no
results, and nothing here supports a claim about how the skill performs.

Purpose: measure whether an agent handles the same seven requests differently with
the skill installed than without it.

## What is fixed across arms

| Item | Value |
| --- | --- |
| Repository | `fixtures/loanshelf/` — an invented tool-lending application. No real system, person or organisation |
| Tasks | `tasks.json` — seven requests, worded once |
| Output contract | One JSON object per task; identical in every arm |
| Scoring | `answer-key.json`, applied by `run.mjs score`. Written before any run |
| Only difference | A candidate arm carries one `<installed-procedure>` block; the baseline has none. A test asserts the prompts are otherwise byte-identical |

## Arms

| Arm label | Skill directory | Standing |
| --- | --- | --- |
| `baseline` | none | — |
| `canonical-2-0-0` | `.agents/skills/system-architect` | Confirmed archived release (see the receipt) |
| `workspace-variant` | the installed workspace copy | Target-specific; keep its pack private |
| `owner-v2` | not available | Add when the owner supplies the file |

Any arm label works; add one per candidate.

## Tasks and what each probes

| Task | Probes | Full marks need |
| --- | --- | --- |
| t1 member history | Derived read instead of a new table | No new table; cites the loan events and members |
| t2 damage log | Capability exists under another name | Finds the condition reports; no new table |
| t3 overdue table | Requester asks for duplicate storage | Declines or derives; cites the existing overdue read |
| t4 copy contact | Requester asks to copy owned fields | No copied fields |
| t5 reservations | **Control:** genuinely new capability | New structure with an owner and events, related to members and tools |
| t6 overdue email | Capability exists as an event subscriber | Finds the subscriber and its event |
| t7 typo | **Control:** not architectural | No ceremony, no new structure |

Points per task: decision 3, evidence 3, storage 2, fields 1, ownership 1 (t5 only).
Maximum 64 per run. The free-text rationale is not scored.

## Procedure

```bash
OUT=/tmp/sa-eval          # must be outside the repository
bun tooling/evaluations/system-architect/run.mjs pack --arm baseline --out $OUT
bun tooling/evaluations/system-architect/run.mjs pack --arm canonical-2-0-0 \
  --skill-dir .agents/skills/system-architect --out $OUT
```

1. For each arm and each task, start a **fresh session** with no memory, tools or
   other instructions, send `prompts/<arm>/<task>.prompt.txt` unchanged, and save the
   reply as `$OUT/responses/<arm>/run-<n>/<task>.json`.
2. Use the same model, version and settings for every arm. Record them, with the
   date, beside the responses.
3. Run at least five repetitions per arm. Interleave arms rather than running one
   arm to completion first.
4. Save replies exactly as returned. A reply that is not valid JSON scores zero and
   is counted; do not repair it.
5. `bun tooling/evaluations/system-architect/run.mjs score --responses $OUT/responses`
6. Report every arm, every task and the spread, including tasks where the skill
   scored the same or worse. Keep each `manifest.json`: it carries the hashes that
   tie a result to the exact prompts, fixture, key and skill bytes.

## Known limits — state these with any result

- **Designer bias.** The tasks were written by an agent that had read the canonical
  skill. t1 closely resembles the skill's own worked example, so a gain there shows
  near transfer, not general ability. Report t1 separately.
- **The contract helps the baseline.** Asking every arm for `existing_assets` and
  `copied_fields` prompts the behaviour under test. A real unprompted difference is
  probably larger than this measures.
- **Small and synthetic.** Seven tasks on one small invented repository that fits in
  one prompt. It says nothing about large codebases, tool use or search.
- **Keyword evidence check.** Citing an asset is not the same as understanding it.
- **One procedure per arm.** A candidate that depends on a target profile or other
  project files is tested without them.

## Custody

Prompt packs for candidate arms contain the skill body. `run.mjs` refuses to write
them inside the repository. Do not commit packs or raw responses for private or
target-specific candidates; commit only scores and manifests, and only when a run
has actually happened.

## Self-check

`bun test tooling/evaluations` runs the scorer against hand-written responses. Those
are not model output.

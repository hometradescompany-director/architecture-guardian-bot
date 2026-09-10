# Skills Foundry — a dedicated home for Atlas-harvested skills

This project stops being a demo app and becomes the **Skills Foundry**: the single
place where skills and plugins are written, versioned, and exported into Atlas,
HTC Hub, Harmony Hub, or any future project.

## What I found

**Atlas Project** is the rich source: 60+ modules, a five-layer spine
(Identity · Events · Relationships · Evidence · Stewardship), versioned boundary
contracts, a Universal Registry Framework, the Witness tamper-evident protocol,
holonarchy, constitution and epistemic-middleware doctrines, provenance intake,
federation topology, and a customer portal. It already carries one skill:
`system-architect` (the same one living here).

**Atlas Harmony Hub** is currently an untouched starter template — no modules,
no doctrine, nothing to harvest. Its value is as a *target* for skills, not a source.

## Step 1 — you pick the skills (nothing gets written yet)

Candidates harvested from Atlas, each grounded in real doctrine or code there.
Review this list and tell me which to build; I will only write the ones you name.

**Architecture and governance**
1. `system-architect` — already exists here; would be re-homed and made
   project-agnostic with a per-project configuration block.
2. `registry-designer` — apply the Universal Registry Framework: when to extend a
   registry, when to generalise, when a new one is justified.
3. `federation-contract-author` — write and version boundary contracts; decide
   nested projection vs standalone product vs fused state.
4. `spine-layer-router` — given a new concept, place it on the correct spine layer
   instead of inventing a parallel store.

**Data and events**
5. `event-spine-designer` — model a change as an emitted event with relationships,
   not a mutated snapshot.
6. `entity-normalizer` — find duplicate storage across modules and collapse it to a
   single source of truth.
7. `migration-author` — Postgres migrations with the non-negotiable
   CREATE → GRANT → RLS → POLICY order, plus seed rows.

**Evidence and truth**
8. `provenance-guardian` — typed absence over silent nulls; originals immutable;
   derivatives separately provenanced.
9. `witness-integrator` — wire the tamper-evident capture protocol into a new
   surface, hash chain and device identity intact.
10. `epistemic-reviewer` — unknown stays unknown; never infer state from intent;
    grade claim maturity before it becomes UI.

**Delivery and craft**
11. `module-scaffolder` — create a module the Atlas way: DOCTRINE.md, types,
    index, tests, route as a thin page.
12. `route-surface-builder` — TanStack Start route conventions, head metadata,
    loader vs component fetching, auth boundaries.
13. `security-reviewer` — RLS, role tables, server/client boundary, secret handling.
14. `knowledge-capture` — turn a solved problem into a reusable, searchable,
    teachable lesson rather than losing it.

**Plugin-shaped (scripts, not just prose)**
15. `doctrine-linter` — script that flags duplicate storage, orphaned modules and
    missing GRANTs across a repo.
16. `skill-exporter` — script that packages any skill here into a drop-in folder
    for another project.

## Step 2 — convert this project into the Foundry

- Replace the placeholder home page with a Skills index: every skill's name,
  description, triggers, and status, read from the skill files themselves at build
  time. Read-only browsing, no database.
- Add a detail page per skill rendering its SKILL.md.
- Keep the app deliberately thin — this is a library with a viewer, not an app.

## Step 3 — repo structure and GitHub

```text
.agents/skills/<skill-name>/     drafts authored here
  SKILL.md
  references/
  scripts/
.workspace/skills/<skill-name>/  activated copies (managed by Lovable)
docs/                            authoring conventions, harvest notes
src/routes/                      index + per-skill viewer
```

Every skill gets a shared shape: frontmatter (`name`, `description`), triggers,
hard rules, decision order, a worked example, and a pressure test.

**GitHub:** I cannot create or connect the repository from chat. You connect it
once from the Lovable editor — the plus menu in the chat input, then GitHub —
and every change here commits straight to that repo. Suggested name:
`skills-foundry`. Tell me the name you want and I'll set the README, package name
and docs to match.

## Technical notes

- No backend is needed. Skill content is plain markdown on disk; the viewer reads
  it through Vite's glob import, so there is no database, no auth, and no runtime
  fetching.
- Each skill is activated with the skills tooling after its draft directory is
  complete, so it becomes usable via `/` in chat inside this project.
- Skills are portable by copy: a skill folder dropped into another project's
  drafts folder and activated there works unchanged. Scripts stay dependency-free
  (Node built-ins only) so they run anywhere.
- Nothing in Atlas is modified — it was read from a read-only snapshot.

## Open question

Which of the 16 candidates do you want? Reply with numbers, or say "all", or name
areas to drop.

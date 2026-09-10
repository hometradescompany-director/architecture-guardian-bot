# Skills Foundry

Hub Architecture Creator becomes **Skills Foundry**: the place where reusable craft
is harvested from working systems, authored, validated, versioned, viewed and
exported — without ever becoming a second source of truth.

## Constitutional boundary

- **Atlas owns truth.** Foundry owns reusable procedure *derived* from truth.
- A skill may say "derived from Atlas doctrine at snapshot X". It may never say
  "therefore this defines Atlas's governing truth".
- `.workspace/skills/` is a generated, activated projection only — never a second
  authored source tree.
- Generated output is not source truth. A rendered page is not canonical state.
- Lineage preserved explicitly: `Hub Architecture Creator → Skills Foundry`,
  recorded in provenance docs, not silently erased. Unknown facts (original commit,
  creation date) are recorded as typed unknowns, never invented.

## The 12 skills

| Skill | Owns |
| --- | --- |
| `system-architect` | Architecture before UI, the five-layer spine, spine placement, extension before invention, duplicate-system detection, pressure tests |
| `registry-designer` | Extend / generalise / branch / new-registry decision, ownership and normalisation reasoning |
| `federation-contract-author` | Bounded contracts between independently owned systems, versioning, degradation, rollback |
| `event-spine-designer` | State change as attributable events; timeline primary, snapshots projected |
| `migration-author` | Safe Postgres: CREATE → GRANT → RLS → POLICY, seeds, reversibility, duplicate-schema detection |
| `provenance-guardian` | Immutable originals, separately provenanced derivatives, typed absence, supersession without deletion |
| `witness-integrator` | Witness tamper-evident capture into a new surface; declares its Atlas/Witness dependency honestly |
| `epistemic-reviewer` | Claim maturity: unknown stays unknown; intent, UI and plans prove nothing |
| `module-scaffolder` | Well-bounded module: ownership, types, exports, tests, events, thin route (TanStack specifics in references) |
| `security-reviewer` | RLS, grants, role tables, boundaries, secrets, least privilege, dangerous defaults |
| `knowledge-capture` | Solved problems into searchable, teachable, attributable institutional knowledge |
| `skill-harvester` | The signature capability: source snapshot → evidence → candidate competency → skeleton, with provenance and no silent duplication |

Merged, not lost: `spine-layer-router` → system-architect; `entity-normalizer` →
registry-designer (architecture) + doctrine-linter (mechanical detection);
`route-surface-builder` → module-scaffolder references. `doctrine-linter` and
`skill-exporter` are tooling, not fake plugins.

## Skill and tooling shape

```text
.agents/skills/<name>/
  SKILL.md          frontmatter: name + description only; imperative; < 500 lines
  agents/openai.yaml UI metadata
  references/       framework- or domain-specific detail
  scripts/          only where deterministic checking beats prose
catalog/<name>.json  Foundry metadata sidecar (never in SKILL.md frontmatter)
tooling/doctrine-linter/ | skill-exporter/ | validation/
targets/atlas | htc-hub | harmony-hub | generic
plugins/             reserved, documented, deliberately empty of fake wrappers
docs/architecture | conventions | harvests | provenance
dist/                generated releases only
```

Each catalog entry carries artifact class, version, lifecycle status, source
(project, snapshot, paths, harvest time, evidence standing), lineage, compatibility,
dependencies, test status, release hash, consumers and transformation notes.
Anything unestablished is a typed unknown — `not_searched`, `searched_no_match`,
`inaccessible`, `provenance_lost` — never a fabricated value.

## Tooling

**doctrine-linter** (Node built-ins only) — heuristic checks reported with severity
and evidence standing, never as proof: duplicate authoritative storage, duplicate
domain concepts, orphaned modules, missing ownership, missing GRANTs, public tables
without RLS, RLS without policies, broken skill references, invalid catalog links,
authored files inside the generated `.workspace/skills` tree.

**skill-exporter** — validates the skill, resolves references, checks
`agents/openai.yaml` and frontmatter, consults target compatibility, computes a
release hash, writes a portable package to `dist/`, never mutates source.

## Viewer

A thin, read-only surface — no backend, no database, no auth. Skill and catalog
content is read at build time through Vite glob imports.

- Home: every artifact with display name, class, description, version, lifecycle,
  origin, dependencies, compatibility, test status, activation state; filters for
  Skills / Tooling / Plugins / Draft / Tested / Released / Atlas-specific / Generic.
- Detail: full provenance made comprehensible — source project, paths, snapshot,
  provenance status, lineage and supersession, consumers, test state, content hash,
  transformation notes, then the rendered SKILL.md and its bundled files.

## Validation

- Structural: SKILL.md present, valid YAML, allowed keys only, name conventions,
  `agents/openai.yaml` present, references resolve, no placeholder files, authored
  and generated trees not confused.
- Behavioural fixtures per skill: one task it should own, one nearby task it should
  not, one that challenges a core invariant. Simple and inspectable, no framework.
- Tooling tests actually executed against real fixtures, plus the production build.

## Order of work

1. Provenance and lineage records; Foundry architecture and convention docs.
2. Directory skeleton: catalog, tooling, targets, plugins, docs, dist.
3. Re-home and strengthen `system-architect`; author the other 11.
4. Catalog sidecars and target profiles.
5. doctrine-linter, skill-exporter, validation harness.
6. Viewer index and detail routes; replace the placeholder home page.
7. Run validation, tooling tests and the build; fix what they surface.
8. README, package naming and metadata for `skills-foundry`.
9. Final pressure test, then the completion report. **No GitHub connection.**

## Technical notes

- Markdown stays on disk; the viewer imports it at build time. No tables, no
  runtime fetching, no auth.
- Tooling scripts stay dependency-free so they run in any target project.
- Atlas is read from a read-only snapshot; nothing there is modified.
- Skills activate here via the skills tooling, which writes `.workspace/skills` —
  that tree stays generated and is documented as non-authoritative.

## Known typed absences going in

- Hub Architecture Creator's original creation date and first commit:
  `unknown / not_established`.
- Atlas Harmony Hub carries no doctrine to harvest — recorded as
  `searched_no_match`, and it exists as a target profile, not a source.

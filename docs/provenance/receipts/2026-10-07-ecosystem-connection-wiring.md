# Receipt — ecosystem connection wiring pass (2026-10-07)

Authorised by: Jarrod Cobb. Scope: wire existing MCP / Atlas / Swarm adapters using
configured authority and contracts. Outcome: **one connection wired (already live); no
outbound connection enabled**, because no compatible contract or credential exists.

## Evidence read

- Skills Foundry `AGENTS.md`, project knowledge, `docs/architecture/foundry-architecture.md`.
- Server secret names present (values never read): `CAUSALITY_GUNDAM_MCP_TOKEN`,
  `GITHUB_API_KEY` (connector), `LOVABLE_API_KEY`, `LOVABLE_CRON_SECRET`.
- Atlas Project `d387b620-9214-499c-9e87-1890a12131ad`, read-only snapshot at commit `eb942799`:
  - `src/modules/software/federation-repository-declarations.ts` — `skills-foundry`:
    `atlasMount.state = unavailable`, `contract = not-yet-declared`,
    `eventHandoff = { contracts: [], direction: "none" }`,
    uncertainty "No Atlas runtime transport or activation authority is declared."
  - `docs/integration/atlas-swarm-handoff-v1.md` — Atlas ↔ Swarm only; deployed Swarm
    host "unavailable — no deployment exists". Skills Foundry is not a party.
  - Atlas Gateway (`/api/public/v1/*`, `atlas_gw_` tokens, per-client narrowed grants):
    no Gateway client or grant for Skills Foundry is declared.

## Connections

| Edge | State | Basis |
| --- | --- | --- |
| Foundry `/mcp` (Causality Gundam) → MCP clients | live, unchanged | verified 2026-10-06 in production; two-slot rotation and hashes intact |
| Foundry → GitHub (connector) | linked, unchanged | used for repo pushes only |
| Foundry → Atlas Gateway | **disabled — typed absence `not-yet-declared`** | Atlas declares no contract, direction or grant |
| Atlas → Foundry | **disabled — `not-yet-declared`** | same declaration; Atlas offers `read skills.releases` only as an intent |
| Foundry ↔ Swarm | **disabled — `never-existed`** | no contract names Foundry; no Swarm deployment |

No outbound client code was written: building one would invent an event name, an
endpoint scope and an authority grant that Atlas has not declared.

## What would unblock Foundry → Atlas (owner decisions, in Atlas)

1. Atlas declares a Foundry `eventHandoff` contract (event names, direction, idempotency key).
2. Atlas admin creates a Gateway client for `skills-foundry` with one narrowed grant and
   issues a token (raw value shown once).
3. The operator saves it here through the secure secret form. Proposed names, mirroring
   Atlas's Swarm convention: `ATLAS_GATEWAY_URL` (full events URL) and
   `ATLAS_GATEWAY_TOKEN` (raw `atlas_gw_…`), plus `ATLAS_GATEWAY_TOKEN_NEXT` for rotation.
   None exist today.

## Unchanged blockers

- Eight draft memory-suite skills: missing required sections; canonical originals not rewritten.
- `spatial-interface`: no authored source (`searched_no_match`).
- No skill was promoted.

## Tests (fresh)

| Command | Exit | Result |
| --- | --- | --- |
| `bun run test:mcp` (payload check, build, tests) | 0 | 36 pass, 0 fail (2 new: replay/idempotency) |
| `bunx tsgo --noEmit -p .` | 0 | clean |
| `bun test ./tooling/holonata` | 0 | 253 pass |
| `bun run test` | 1 | 9/11, the two known blockers above |

Auth rejection and transport failure (oversized, chunked, malformed, wrong method,
foreign origin) were already covered. Nothing was published; no secret value was read or written.

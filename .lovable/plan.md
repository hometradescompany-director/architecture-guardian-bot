# Atlas Message Envelope v1 — handoff (research only, nothing built yet)

## Verified this turn (I read these files)
- Skills Foundry already holds the pieces a messaging contract would build on: `federation-contract-author` (lifecycle `tested`), `event-spine-designer`, `provenance-guardian`, `security-reviewer`, and the HOLNAANATA contracts `AuthorityReceipt/v1.3` (`no matching authority != explicit deny`) and `TypedAbsence/v1.4`, each with tests under `tooling/holonata/`.
- Authored skills are in `.agents/skills/*`, and their records are in `catalog/*.json`. Nothing in the catalog defines a message envelope, delivery receipt, dedupe or interruption policy.
- Earlier this project: Atlas↔Foundry and Swarm links are blocked (no declared contract, no keys). `/mcp` is the only live connection.

## Not verified
- I didn't open issue Swarm-Home-Hub#507 in this turn. The plan treats it as the upstream requirements source only, and its contents need to be checked against this plan.
- I didn't recheck the current state of Atlas's or Swarm's code.

## Ownership (proposed)
```text
Skills Foundry  -> owns the contract text, its schema and the conformance tests
Atlas           -> governance: identity, consent, authority receipts, stewardship
Swarm           -> execution: transport, queues, delivery, reporting receipts back
```
Foundry ships the method and test cases. It never sends messages.

## Contract: AtlasMessageEnvelope/v1 (proposed)
- **Identity:** `envelopeId` (ULID), `idempotencyKey`, sender and recipient as opaque pseudonymous references (no personal data), `actorKind: human|agent`, `causationId`/`correlationId`.
- **Consent:** a reference to an Atlas `AuthorityReceipt`. A missing receipt becomes typed refusal `no_authority`, which is a different outcome from `denied`.
- **Lifetime:** `issuedAt`, `ttlSeconds`, `expiresAt`. Expired messages get refusal `expired`.
- **Interruption, controlled by the recipient:** `urgency` is only the sender's request. The recipient's policy (quiet mode, allowed interruption levels, rate limit, collapse window) decides the outcome. The sender can never override it.
- **Receipts:** four separate kinds, each its own event with time, attribution and provenance hash. None implies another.
  `accepted` (the transport took it) -> `delivered` (it reached the recipient's inbox) -> `observed` (the recipient saw it) -> `acted` (the recipient responded or did something).
- **Typed refusals:** `no_authority | denied | expired | duplicate | rate_limited | quiet_mode_deferred | collapsed | backpressure | malformed | unknown_recipient`.
- **Flood collapse:** messages with the same `collapseKey` inside the window merge into one. The merged message keeps a count and the ids of the originals, so nothing is silently dropped.
- **Backpressure:** the receiver returns `backpressure` with `retryAfter`. Senders must respect it.
- **Provenance:** a SHA-256 hash of the canonical envelope, plus a hash chain linking each receipt to the one before.

## Optional standards (no new transport or infrastructure)
- **CloudEvents 1.0:** recommended as an optional wrapper. `id/source/type/time` map cleanly onto the envelope. This is a format mapping only, with no extra dependency.
- **NATS:** a possible Swarm transport and Swarm's decision. JetStream dedupe uses `Nats-Msg-Id = idempotencyKey`. Not a Foundry dependency.
- **ActivityPub:** not recommended for v1. It is a public federation model, it carries actor identities that conflict with the no-personal-data rule, and it has no receipt or interruption semantics.

## Smallest safe PR (when approved)
1. Add `docs/atlas-message-envelope-v1.md` (the contract) and `catalog/atlas-message-envelope.json` with lifecycle `draft`, so nothing is promoted automatically.
2. Add `tooling/holonata/message-envelope.ts`: pure functions `validateEnvelope`, `decideInterruption(policy, envelope, history)` and `nextReceipt`, with no I/O.
3. Extend `federation-contract-author` with a reference to the envelope rather than writing a new skill.
4. Add `message-envelope.test.ts` with these minimal tests:
   - duplicate `idempotencyKey` -> `duplicate`
   - expired -> `expired`
   - missing authority -> `no_authority`, not `denied`
   - quiet mode defers urgency `high` and lets `critical` through only if the recipient's policy allows it
   - rate limit -> `rate_limited`
   - collapse keeps the count and source ids
   - `observed` without `delivered` is rejected
   - the provenance hash is deterministic
5. Out of scope: transport, storage tables, `/mcp` changes, Atlas or Swarm wiring, deployment.

## Open decisions for Atlas and Swarm
- Who keeps the recipient's interruption policy: Atlas (proposed), with Swarm caching it read-only.
- Whether `observed` needs the recipient's consent (privacy). Proposed: opt-in per recipient.

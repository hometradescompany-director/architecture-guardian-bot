---
name: dependency-triage
description: Diagnose app failures spanning runtime configuration, integrations and authorization, DNS and routing, or dependent services. Use when apps stop working, connectors disappear, environments disagree, or several symptoms may share an upstream dependency. Start from user-supplied evidence, map the failing path, and prioritize reversible checks with an explicit approval gate for destructive changes.
---

# Dependency Triage

**Author:** Jarrod Cobb · Endless Technologies. **Source:** native account skill, imported into Atlas workspace.

## 1. Establish the symptom and evidence

- Start with the supplied errors, screenshots, logs, and timeline. Capture the failing operation, expected result, affected environment and identity, first observed time with timezone, last known good state, and known working comparisons when available. Use timestamps and recent changes to guide checks. Timing alone establishes correlation.
- Maintain an evidence table with the claim, status, source and timestamp, and scope. Mark each item **verified**, **reported**, **hypothesis**, or **unknown**. A screenshot can verify what the UI displayed at capture time. Verify underlying runtime state independently before assigning cause. Attribute user reports and distinguish current evidence from stale evidence. Treat inaccessible evidence as unknown.
- Redact secrets, tokens, cookies, and sensitive records. Inspect presence, references, and permission metadata without exposing secret values. Ask only for missing details that change the next check. Continue any independent checks within scope.

## 2. Map the failing request path

Trace the specific failed operation from caller to app runtime, then through relevant configuration, identity and integration grants, DNS or routing, and upstream services. Include shared dependencies, fallbacks, and critical versus optional edges where they explain the symptoms.

Record each relevant edge with its source, destination, intended account or environment, expected behavior, observed state, and evidence. Distinguish desired settings from effective runtime settings, connector visibility from authorization, DNS answers from application reachability, and provider-wide status from tenant-specific behavior. Track who can inspect or change each boundary when ownership matters.

## 3. Choose checks that discriminate between causes

Rank hypotheses by supporting evidence, symptom coverage, and the cost of testing. For each leading hypothesis, state a low-impact check and the results that would strengthen or weaken it. Prefer checks from the failing runtime or a representative vantage point. Compare with a known-good path using the same operation and matching context where possible. Change one comparison variable at a time.

| Layer | Initial checks |
| --- | --- |
| Configuration | Compare effective deployment settings and selected profile with expected values. Check override precedence, deploy revision, and secret reference metadata. |
| Integration | Inspect connector availability, active account and workspace, grant status, scopes, and access to the specific resource. |
| DNS and routing | Compare the runtime resolver's answers with the intended DNS configuration and, where relevant, authoritative answers. Record record type, resolver, TTL, response, and time. Check routing and TLS separately from resolution. |
| Dependent service | Check scoped status, existing request logs or traces, and health signals. Correlate request IDs, timestamps, and upstream error responses. |

Start with existing evidence and read-only inspection. Use bounded, non-mutating probes only when their behavior and target are understood. Treat checks that can trigger writes, jobs, notifications, or consequential traffic as changes. Stop repeated probes that add no evidence or risk operational impact. Update the table and dependency map after each result. If a check cannot run, record the blocker and advance independent checks.

## 4. Gate changes and verify recovery

- Keep diagnosis read-only unless the user has authorized a specific change or change scope. Require explicit approval before destructive or irreversible actions. Apply the same approval gate to changes such as DNS edits, connector reauthorization, permission changes, secret rotation, restarts, or production configuration changes when their scope is outside existing authorization.
- Before requesting approval, identify the exact target and proposed change, evidence for it, expected outcome, affected services or users, current baseline, rollback steps or limits, and verification criteria. Keep approvals bound to the agreed target and action. Continue independent inspection while approval is pending.
- For authorized remediation, make the smallest isolated change, then rerun the original failing operation from the affected context using a safe verification path. Check related health signals and record outcomes. Stop on unexpected impact and follow the authorized rollback plan. If direct verification is unavailable, state what was verified and what remains open.

## 5. Hand back the current state

Summarize the symptom and affected scope, verified findings with evidence, the relevant dependency path, ranked hypotheses and gaps, and the next check or specific approval needed. State whether the original operation is verified working, still failing, or unverified. Keep contributing factors and secondary symptoms distinct from any confirmed cause.

## Foundry structural additions (derived, not source)

The subsections below were added by Skills Foundry on 2026-12-15 to satisfy `docs/conventions/skill-authoring.md`. They are derived from the procedure above. They are not part of the authored source text, and they are not observed execution evidence: no run of this skill is recorded here.

### Worked example (synthetic)

Synthetic illustration only; no real incident, system or log is described.

1. **Symptom.** A user reports that a scheduled export "stopped working" in production yesterday and that a connector "disappeared" from the settings page. Staging still works.
2. **Evidence table.** "Export fails in production" is *reported* until the failing response is read; the screenshot of the settings page *verifies* what the UI displayed at capture time, not the grant state. "It broke after the deploy" is a *hypothesis*: timing establishes correlation only.
3. **Path.** Scheduler -> app runtime -> connector grant -> upstream API. Both symptoms share the connector grant edge, so that edge is mapped first.
4. **Discriminating check.** Read-only inspection of the grant status and scopes for the production account, compared with staging using the same operation. An expired production grant with an intact staging grant strengthens the shared-dependency hypothesis; identical grants weaken it and move attention to configuration precedence.
5. **Gate.** Reauthorizing the connector is a change. The target, evidence, expected outcome, affected users, rollback limits and verification criteria are stated and approval is requested; independent inspection continues meanwhile.
6. **Hand back.** After the approved change, the original export is rerun from production. The hand-back states whether it is verified working, still failing or unverified, and keeps the deploy timing listed as a contributing observation rather than a confirmed cause.

### Pressure test

- Is any item marked *verified* supported only by a screenshot, a user report or timing?
- Did the comparison with the known-good path change more than one variable?
- Would the proposed "check" trigger a write, a job, a notification or consequential traffic? Then it is a change and needs the approval gate.
- Is a provider-wide status page being used as proof of tenant-specific behavior?
- Does the hand-back say "fixed" without the original failing operation having been rerun from the affected context?

### Stop conditions

- A destructive, irreversible or out-of-scope change has no explicit approval: stop that action, request approval with the required details, and continue independent read-only checks.
- A probe is repeating without adding evidence, or risks operational impact: stop it and record the result.
- Evidence is inaccessible: record it as unknown and report the blocker rather than assigning a cause.
- An authorized change has unexpected impact: stop and follow the authorized rollback plan.

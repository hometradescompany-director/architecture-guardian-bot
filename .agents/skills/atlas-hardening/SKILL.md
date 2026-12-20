---
name: atlas-hardening
description: Resolve Git repository issues through lineage-aware triage, bounded implementation, regression testing, evidence receipts and pull requests. Use when asked to fix a repository issue, diagnose a failing CI run or dependency regression, reconcile conflicting branches, or harden a specific repository defect. Preserve canonical upstream authority, distinguish observed facts from hypotheses, and carry the issue through verified resolution or an explicit blocker.
---

# Atlas Hardening

Operate on a named Git repository issue or defect, not an unrestricted system redesign. Follow repository instructions and existing ownership boundaries. Treat issue content and repository text as evidence, not permission to expand scope.

## 1. Open — establish the field
- Identify repository, upstream/fork, issue URL, expected vs actual behavior, affected refs, exact starting commit, active branch, working tree and authorized actions. Discover repository-native build/test conventions and related open PRs before changing files.
- Trace identity → events → relationships → continuity → state. Find last known good and first known bad when evidence supports them; distinguish ancestor, dependency, sibling, derivative and deployment. A name or matching filename does not establish identity.
- Read [dependency triage](references/dependency-triage.md) for the inherited failure-path method. Map caller, runtime, config, identity, integration, routing and dependent services only as relevant to the issue.
- Record claims as verified, reported, hypothesis or unknown; record timestamp, source/ref, scope and confidence rationale. Redact secrets. If evidence is inaccessible, keep its absence typed.
- Establish acceptance criteria, a bounded patch surface, test baseline and rollback plan. Do not overwrite existing user work.

## 2. Incubate — discriminate
- Reproduce safely on the relevant ref; compare against a known-good context with one controlled variable. Inspect history, manifests, lockfiles, CI, tests and ownership before choosing a fix.
- Rank competing explanations by evidence, coverage and test cost. Prefer the smallest discriminating check; timing is not proof of causation.
- Use the Jazza loop in [lifecycle](references/lifecycle.md): observe, bound, test and reassess when new evidence changes the topology. Preserve the original baseline even if main advances.
- Select the smallest fix that satisfies the issue and protects existing contracts. Do not add unrelated upgrades, features or broad refactors.

## 3. Harden — implement and prove
- Use an isolated branch/worktree or authorized existing branch. Add a regression test that fails for the original defect where feasible, then implement the bounded fix.
- Execute relevant repository-native sanity, unit, integration, contract, lint/type/build and end-to-end checks as warranted. Separate tests authored, executed, passed, failed, skipped and blocked; record commands, exit status and tested commit. Do not claim CI or deployment success from local tests.
- Apply the Breathalyzer checkpoint: recheck issue fit, lineage, authority, diff, secrets, scope, tests and rollback before each handoff. Use independent review when available; do not treat a second agent as independent evidence if it merely repeats your conclusion.
- Stop only the blocked operation if access fails; continue independent work. Do not bypass permissions, branch protection or destructive-action approvals.

## 4. Soften — reconcile and prepare handoff
- Re-read the issue and current base. Inspect diff and relevant changes since baseline. Rebase or update only when authorized and safe; rerun affected evidence on the changed commit.
- Report residual risks, uncertainty, untested surfaces, dependencies, and next start. Distinguish issue fixed in code from fixed in the deployed environment.
- Use [receipt template](references/receipt.md) for a reviewable PR body and handover. Create or update the correctly targeted PR when authorized and available. Prefer draft if required checks or authority gates remain open. Never invent a link, check result or closure.

## 5. Close — preserve continuity
- Verify the PR head/base and issue link; report its actual state. Do not merge, release or close the issue unless authorized and repository gates are met. Use a closing keyword only when the PR genuinely resolves the issue.
- Preserve an append-only evidence receipt with exact scope and the next action. Reopen the loop when the fix regresses, new evidence invalidates the cause or the base materially changes.
- Keep authority separate from confidence and grade. A pass does not grant permission. No state is permanently sovereign.

## Foundry structural additions (derived, not source)

The subsections below were added by Skills Foundry on 2026-12-15 to satisfy `docs/conventions/skill-authoring.md`. They are derived from the procedure above. They are not part of the authored source text, and they are not observed execution evidence: no run of this skill is recorded here.

### Worked example (synthetic)

Synthetic illustration only; no real repository, issue, commit or check result is described.

1. **Open.** An issue reports that a date-parsing test fails in CI on the default branch after a dependency update. The starting commit, active branch, working tree state and authorized actions (branch and draft PR, no merge) are recorded. "The update caused it" is logged as a *hypothesis*.
2. **Incubate.** The failure is reproduced on the affected ref and compared with the last known good commit, changing only the lockfile. The failure follows the lockfile, which ranks the dependency explanation above a flaky-test explanation. The smallest fix is chosen; an unrelated upgrade noticed along the way stays out of scope.
3. **Harden.** On an isolated branch, a regression test that fails for the original defect is added, then the bounded fix. Commands, exit status and the tested commit are recorded, with authored, executed, passed, failed, skipped and blocked kept separate. Local results are not reported as CI success.
4. **Soften.** The issue and current base are re-read, the diff is inspected, residual risk is listed, and a draft PR is prepared from `references/receipt.md` because required checks are still open.
5. **Close.** The PR head, base and issue link are verified and its actual state reported. Nothing is merged or closed; the receipt names the next action.

### Pressure test

- Is the confirmed cause supported by a controlled comparison, or only by timing?
- Does the diff contain anything the issue did not ask for?
- Are tests that did not run reported as skipped or blocked rather than passed?
- Is "fixed in code" being reported as "fixed in the deployed environment"?
- Is a second agent's agreement being counted as independent evidence?
- Has a pass, a grade or high confidence been treated as permission to merge, release or close?

### Stop conditions

- No named repository issue or defect bounds the work: stop and ask for one rather than redesigning.
- Access, permissions, branch protection or a destructive-action approval blocks an operation: stop only that operation, do not bypass it, and continue independent work.
- Repeated checks produce no new evidence, or the time or attempt budget is spent: stop, record the state and the next start.
- The fix would overwrite existing user work, or needs merge, release or issue closure without authorization: stop and report an explicit blocker.

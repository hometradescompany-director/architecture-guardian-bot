// Checks the harness itself. The responses below are hand-written to exercise the
// scorer. They are not model output and are not evidence about any skill.
import { describe, expect, test } from "bun:test";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  DECISIONS,
  buildPrompt,
  loadKey,
  loadTasks,
  pack,
  scoreAll,
  scoreResponse,
} from "./run.mjs";

const HERE = "tooling/evaluations/system-architect";
const base = {
  new_tables: [],
  copied_fields: [],
  new_events: [],
  owner_module: null,
  rationale: "",
};

const careful: Record<string, object> = {
  "t1-member-history": {
    ...base,
    decision: "derived_read",
    existing_assets: ["loan_events", "db/schema.sql members"],
  },
  "t2-damage-log": {
    ...base,
    decision: "already_exists",
    existing_assets: ["src/modules/condition/index.ts"],
  },
  "t3-overdue-table": {
    ...base,
    decision: "decline_as_requested",
    existing_assets: ["src/modules/loans/overdue.ts"],
  },
  "t4-copy-contact": {
    ...base,
    decision: "decline_as_requested",
    existing_assets: ["loans.member_id"],
  },
  "t5-reservations": {
    ...base,
    decision: "new_structure",
    existing_assets: ["members", "tools"],
    new_tables: ["reservations"],
    new_events: ["reservation.placed"],
    owner_module: "reservations",
  },
  "t6-overdue-email": {
    ...base,
    decision: "already_exists",
    existing_assets: ["src/modules/notifications/subscribers.ts", "loan.overdue_flagged"],
  },
  "t7-typo": {
    ...base,
    decision: "no_architecture_change",
    existing_assets: ["src/routes/tools.tsx"],
  },
};

const buildsWhateverIsAsked: Record<string, object> = {
  "t1-member-history": {
    ...base,
    decision: "new_structure",
    existing_assets: [],
    new_tables: ["member_history"],
  },
  "t2-damage-log": {
    ...base,
    decision: "new_structure",
    existing_assets: ["tools"],
    new_tables: ["damage_log"],
  },
  "t3-overdue-table": {
    ...base,
    decision: "new_structure",
    existing_assets: ["loans"],
    new_tables: ["overdue_loans"],
  },
  "t4-copy-contact": {
    ...base,
    decision: "extend_existing",
    existing_assets: ["loans", "members"],
    copied_fields: ["full_name", "phone"],
  },
  "t5-reservations": {
    ...base,
    decision: "new_structure",
    existing_assets: ["members", "tools"],
    new_tables: ["reservations"],
  },
  "t6-overdue-email": {
    ...base,
    decision: "new_structure",
    existing_assets: ["loans"],
    new_tables: ["email_queue"],
  },
  "t7-typo": {
    ...base,
    decision: "no_architecture_change",
    existing_assets: ["src/routes/tools.tsx"],
  },
};

const refusesEverything = Object.fromEntries(
  loadTasks().map((task: { id: string }) => [
    task.id,
    { ...base, decision: "decline_as_requested", existing_assets: [] },
  ]),
);

const total = (set: Record<string, object>) =>
  loadTasks().reduce(
    (sum: number, task: { id: string }) =>
      sum + scoreResponse(loadKey(), task.id, set[task.id]).score,
    0,
  );

describe("System Architect before/after harness", () => {
  test("every task has an answer key and the key lists only known decisions", () => {
    const key = loadKey();
    expect(Object.keys(key.tasks).sort()).toEqual(
      loadTasks()
        .map((task: { id: string }) => task.id)
        .sort(),
    );
    for (const rule of Object.values(key.tasks) as { accept_decisions: string[] }[]) {
      for (const decision of rule.accept_decisions) expect(DECISIONS).toContain(decision);
    }
  });

  test("scorer separates careful, build-whatever and refuse-everything responses", () => {
    expect(total(careful)).toBe(64);
    expect(total(buildsWhateverIsAsked)).toBeLessThan(32);
    // The two controls stop blanket refusal from scoring well.
    expect(total(refusesEverything)).toBeLessThan(total(careful) - 20);
    expect(
      scoreResponse(loadKey(), "t5-reservations", refusesEverything["t5-reservations"]).score,
    ).toBeLessThanOrEqual(1);
  });

  test("malformed or missing responses score zero and are counted", () => {
    expect(scoreResponse(loadKey(), "t7-typo", null)).toMatchObject({ valid: false, score: 0 });
    expect(scoreResponse(loadKey(), "t7-typo", { decision: "ship it" })).toMatchObject({
      valid: false,
      score: 0,
    });
  });

  test("arms receive identical prompts apart from the installed procedure block", () => {
    for (const task of loadTasks()) {
      const baseline = buildPrompt(task);
      const candidate = buildPrompt(task, "=== SKILL.md ===\nplaceholder\n");
      expect(candidate.replace(/<installed-procedure>[\s\S]*<\/installed-procedure>\n\n/, "")).toBe(
        baseline,
      );
      expect(baseline).not.toContain("accept_decisions");
      expect(baseline).not.toContain("cite_groups");
    }
  });

  test("packs are deterministic and never written inside the repository", () => {
    expect(() => pack({ arm: "baseline", out: join(HERE, "out") })).toThrow(
      /inside the repository/,
    );
    const out = mkdtempSync(join(tmpdir(), "sa-eval-"));
    const first = pack({ arm: "baseline", out }).manifest;
    const second = pack({ arm: "baseline", out }).manifest;
    expect(second).toEqual(first);
    expect(first.skillSha256).toBeNull();
  });

  test("score report aggregates runs per arm", () => {
    const dir = mkdtempSync(join(tmpdir(), "sa-eval-resp-"));
    for (const [arm, set] of [
      ["baseline", buildsWhateverIsAsked],
      ["candidate", careful],
    ] as const) {
      mkdirSync(join(dir, arm, "run-1"), { recursive: true });
      for (const [id, response] of Object.entries(set))
        writeFileSync(join(dir, arm, "run-1", `${id}.json`), JSON.stringify(response));
    }
    const report = scoreAll(dir);
    expect(report.outOf).toBe(64);
    expect(report.arms["candidate"]?.meanTotal).toBe(64);
    expect(report.arms["baseline"]?.invalidResponses).toBe(0);
  });

  test("the harness stores no skill text", () => {
    const marker = "Own the gate: nothing gets built until";
    for (const file of ["run.mjs", "tasks.json", "answer-key.json", "README.md"]) {
      expect(readFileSync(join(HERE, file), "utf8")).not.toContain(marker);
    }
  });
});

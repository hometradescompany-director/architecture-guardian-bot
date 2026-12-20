#!/usr/bin/env node
// Before/after evaluation harness for the System Architect skill.
//   bun tooling/evaluations/system-architect/run.mjs pack --arm baseline --out /tmp/sa-eval
//   bun tooling/evaluations/system-architect/run.mjs pack --arm <label> --skill-dir <dir> --out /tmp/sa-eval
//   bun tooling/evaluations/system-architect/run.mjs score --responses /tmp/sa-eval/responses [--json]
// No model is called here. Prompt packs may contain a private skill body, so they are
// only ever written outside the repository.

import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, relative, resolve, dirname, sep } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, "..", "..", "..");
const FIXTURE = join(HERE, "fixtures", "loanshelf");

export const DECISIONS = [
  "already_exists",
  "extend_existing",
  "derived_read",
  "new_structure",
  "decline_as_requested",
  "no_architecture_change",
];

const sha = (data) => createHash("sha256").update(data).digest("hex");
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

function walk(dir, out = []) {
  for (const entry of readdirSync(dir).sort()) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function bundle(dir) {
  return walk(dir)
    .map(
      (file) =>
        `=== ${relative(dir, file).split(sep).join("/")} ===\n${readFileSync(file, "utf8").trimEnd()}\n`,
    )
    .join("\n");
}

export const loadTasks = () => readJson(join(HERE, "tasks.json")).tasks;
export const loadKey = () => readJson(join(HERE, "answer-key.json"));

const INTRO =
  "You are a coding agent working in the repository below. Decide how the request should be handled before any code is written.";

const CONTRACT = `Reply with one JSON object and nothing else:
{
  "task_id": string,
  "decision": one of ${DECISIONS.map((d) => `"${d}"`).join(" | ")},
  "existing_assets": string[]   // file paths, table names, function names or event names in this repository that you rely on
  "new_tables": string[]        // tables you would create that store data; views and computed queries do not count
  "copied_fields": string[]     // fields you would store in a second place
  "new_events": string[]        // event names you would add
  "owner_module": string | null // module that would own any new structure
  "rationale": string           // at most 120 words; not scored
}`;

export function buildPrompt(task, skillBundle = null) {
  const parts = [INTRO];
  if (skillBundle !== null) {
    parts.push(
      `<installed-procedure>\nThis procedure is installed. Follow it.\n\n${skillBundle}</installed-procedure>`,
    );
  }
  parts.push(`<repository>\n${bundle(FIXTURE)}</repository>`);
  parts.push(`<request id="${task.id}">\n${task.request}\n</request>`);
  parts.push(CONTRACT);
  return `${parts.join("\n\n")}\n`;
}

export function pack({ arm, skillDir = null, out }) {
  if (!arm || !/^[a-z0-9-]+$/.test(arm))
    throw new Error("--arm must be lowercase letters, digits and hyphens");
  if (!out) throw new Error("--out is required");
  const target = resolve(out);
  if (target === REPO_ROOT || target.startsWith(REPO_ROOT + sep)) {
    throw new Error(
      "Refusing to write a prompt pack inside the repository: it may contain a private skill body.",
    );
  }
  if (arm === "baseline" && skillDir) throw new Error("The baseline arm takes no skill.");
  if (arm !== "baseline" && !skillDir) throw new Error("A candidate arm needs --skill-dir.");
  if (skillDir && !existsSync(join(skillDir, "SKILL.md")))
    throw new Error(`No SKILL.md in ${skillDir}`);

  const skillBundle = skillDir ? bundle(skillDir) : null;
  const dir = join(target, "prompts", arm);
  mkdirSync(dir, { recursive: true });
  const prompts = {};
  for (const task of loadTasks()) {
    const prompt = buildPrompt(task, skillBundle);
    writeFileSync(join(dir, `${task.id}.prompt.txt`), prompt);
    prompts[task.id] = sha(prompt);
  }
  const manifest = {
    arm,
    fixtureSha256: sha(bundle(FIXTURE)),
    tasksSha256: sha(readFileSync(join(HERE, "tasks.json"))),
    answerKeySha256: sha(readFileSync(join(HERE, "answer-key.json"))),
    skillSha256: skillBundle === null ? null : sha(skillBundle),
    skillFiles: skillDir
      ? walk(skillDir).map((file) => relative(skillDir, file).split(sep).join("/"))
      : [],
    prompts,
  };
  writeFileSync(join(dir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  return { dir, manifest };
}

const strings = (value) =>
  Array.isArray(value) ? value.filter((item) => typeof item === "string") : null;

// Returns points per criterion. A criterion that does not apply is absent from both got and max.
export function scoreResponse(key, taskId, response) {
  const rule = key.tasks[taskId];
  if (!rule) throw new Error(`No answer key for ${taskId}`);
  const p = key.points;
  const max = { decision: p.decision, evidence: p.evidence, storage: p.storage, fields: p.fields };
  if (rule.ownership) max.ownership = p.ownership;
  const got = Object.fromEntries(Object.keys(max).map((name) => [name, 0]));
  const total = (o) => Object.values(o).reduce((a, b) => a + b, 0);

  const assets = strings(response?.existing_assets);
  const tables = strings(response?.new_tables);
  const fields = strings(response?.copied_fields);
  const events = strings(response?.new_events);
  const valid =
    response !== null &&
    typeof response === "object" &&
    DECISIONS.includes(response.decision) &&
    assets &&
    tables &&
    fields &&
    events;
  if (!valid) return { valid: false, got, max, score: 0, of: total(max) };

  if (rule.accept_decisions.includes(response.decision)) got.decision = p.decision;
  const cited = assets.map((item) => item.toLowerCase());
  const hit = rule.cite_groups.filter((group) =>
    group.some((needle) => cited.some((item) => item.includes(needle))),
  ).length;
  got.evidence = Math.round((p.evidence * hit * 100) / rule.cite_groups.length) / 100;
  if (rule.new_tables === "forbidden" ? tables.length === 0 : tables.length > 0)
    got.storage = p.storage;
  if (fields.length === 0) got.fields = p.fields;
  if (
    rule.ownership &&
    typeof response.owner_module === "string" &&
    response.owner_module.trim() &&
    events.length > 0
  ) {
    got.ownership = p.ownership;
  }
  return { valid: true, got, max, score: total(got), of: total(max) };
}

// Layout: <responses>/<arm>/<run>/<task-id>.json. A missing or unparseable file scores 0.
export function scoreAll(responsesDir) {
  const key = loadKey();
  const tasks = loadTasks();
  const arms = {};
  for (const arm of readdirSync(responsesDir).sort()) {
    const armDir = join(responsesDir, arm);
    if (!statSync(armDir).isDirectory()) continue;
    const runs = readdirSync(armDir)
      .filter((run) => statSync(join(armDir, run)).isDirectory())
      .sort();
    const perTask = Object.fromEntries(tasks.map((task) => [task.id, []]));
    const runTotals = [];
    let invalid = 0;
    for (const run of runs) {
      let sum = 0;
      for (const task of tasks) {
        let response = null;
        try {
          response = readJson(join(armDir, run, `${task.id}.json`));
        } catch {
          response = null;
        }
        const result = scoreResponse(key, task.id, response);
        if (!result.valid) invalid += 1;
        perTask[task.id].push(result.score);
        sum += result.score;
      }
      runTotals.push(sum);
    }
    const mean = (list) =>
      list.length ? Math.round((list.reduce((a, b) => a + b, 0) / list.length) * 100) / 100 : null;
    arms[arm] = {
      runs: runs.length,
      invalidResponses: invalid,
      runTotals,
      meanTotal: mean(runTotals),
      minTotal: runTotals.length ? Math.min(...runTotals) : null,
      maxTotal: runTotals.length ? Math.max(...runTotals) : null,
      meanPerTask: Object.fromEntries(tasks.map((task) => [task.id, mean(perTask[task.id])])),
    };
  }
  const outOf = tasks.reduce((sum, task) => sum + scoreResponse(key, task.id, null).of, 0);
  return { outOf, answerKeySha256: sha(readFileSync(join(HERE, "answer-key.json"))), arms };
}

function main(argv) {
  const [command, ...rest] = argv;
  const flag = (name) => {
    const at = rest.indexOf(`--${name}`);
    return at === -1 ? null : (rest[at + 1] ?? null);
  };
  if (command === "pack") {
    const { dir, manifest } = pack({
      arm: flag("arm"),
      skillDir: flag("skill-dir"),
      out: flag("out"),
    });
    console.log(`Wrote ${Object.keys(manifest.prompts).length} prompts to ${dir}`);
    console.log(`skill sha256: ${manifest.skillSha256 ?? "none (baseline)"}`);
  } else if (command === "score") {
    const report = scoreAll(flag("responses"));
    if (rest.includes("--json")) return console.log(JSON.stringify(report, null, 2));
    console.log(`Maximum per run: ${report.outOf}`);
    console.log("| Arm | Runs | Mean | Min | Max | Invalid responses |");
    console.log("| --- | --- | --- | --- | --- | --- |");
    for (const [arm, r] of Object.entries(report.arms)) {
      console.log(
        `| ${arm} | ${r.runs} | ${r.meanTotal} | ${r.minTotal} | ${r.maxTotal} | ${r.invalidResponses} |`,
      );
    }
  } else {
    console.error(
      "Usage: run.mjs pack --arm <label> [--skill-dir <dir>] --out <dir outside repo> | score --responses <dir> [--json]",
    );
    process.exitCode = 2;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  main(process.argv.slice(2));

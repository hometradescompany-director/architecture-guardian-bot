import { describe, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildKit, KIT } from "./build.mjs";
import { hashFiles } from "../skill-exporter/index.mjs";

const SRC = ".agents/skills/system-architect";
const REL = "releases/system-architect/2.0.0/generic";
const SKILL_FILES = ["SKILL.md", "agents/openai.yaml", "references/spine-placement.md"];

describe("System Architect evaluation kit", () => {
  const entries = execFileSync("tar", ["-tzf", KIT.archive], { encoding: "utf8" }).trim().split("\n").filter((e) => !e.endsWith("/"));
  const dir = mkdtempSync(join(tmpdir(), "kit-test-"));
  execFileSync("tar", ["-xzf", KIT.archive, "-C", dir]);
  const root = join(dir, KIT.dir);

  test("archive is reproducible from the committed release and current canonical source", () => {
    expect(buildKit({ check: true }).ok).toBe(true);
  });
  test("contains exactly the release, skill files, licence and install guide — nothing extra", () => {
    expect(entries.sort()).toEqual(
      ["LICENSE.txt", "INSTALL.md", "release.json", ...SKILL_FILES.map((f) => `skill/${f}`)].map((f) => `${KIT.dir}/${f}`).sort(),
    );
  });
  test("ships the authoritative licence verbatim with a clear install reference", () => {
    expect(readFileSync(join(root, "LICENSE.txt"))).toEqual(readFileSync("public/licenses/system-architect-2.0.0.txt"));
    expect(readFileSync(join(root, "INSTALL.md"), "utf8")).toContain("Read LICENSE.txt before using the skill");
  });
  test("skill files are byte-identical to the canonical source", () => {
    for (const f of SKILL_FILES) expect(readFileSync(join(root, "skill", f)).equals(readFileSync(join(SRC, f)))).toBe(true);
  });
  test("release.json is the exact committed exporter record and its hash recomputes", () => {
    expect(readFileSync(join(root, "release.json")).equals(readFileSync(join(REL, "release.json")))).toBe(true);
    const rel = JSON.parse(readFileSync(join(root, "release.json"), "utf8"));
    expect(rel.files).toEqual(SKILL_FILES);
    expect(hashFiles(join(root, "skill"), rel.files)).toBe(rel.contentHash);
  });
  test("install guide is outside the hashed content and gives usable steps", () => {
    const md = readFileSync(join(root, "INSTALL.md"), "utf8");
    expect(md).toContain(JSON.parse(readFileSync(join(REL, "release.json"), "utf8")).contentHash);
    expect(md).toMatch(/\.agents\/skills\/system-architect/);
    expect(md).toMatch(/not a whole paid collection/i);
  });
  test("no private Causality Gundam content is in the kit", () => {
    const priv = readFileSync(".agents/skills/atlas-continuity/SKILL.md", "utf8").split("\n").find((l) => l.length > 60);
    if (!priv) throw new Error("Private source missing exclusion sentinel");
    for (const e of entries) expect(readFileSync(join(dir, e), "utf8").includes(priv)).toBe(false);
  });
  test("downloads folder serves only the allowlisted kit", () => {
    expect(readdirSync("public/downloads").sort()).toEqual([
      "system-architect-2.0.0-generic-evaluation.tar.gz",
      "system-architect-2.0.0-generic-evaluation-licensed.tar.gz",
    ].sort());
  });
});

import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync, readdirSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PUBLIC_SKILL_DOCS, PUBLIC_TOOLING_DOCS, isPublicSkillDoc } from "../../src/lib/public-docs";

const foundry = readFileSync("src/lib/foundry.ts", "utf8");
const globPaths = [...foundry.matchAll(/"(\.\.\/\.\.\/[^"]+)"/g)].map((m) => (m[1] ?? ""));
const skillGlobs = globPaths.filter((p) => p.includes(".agents/skills/"));
const skillNameOf = (p: string) => (p.split(".agents/skills/")[1] ?? "").split("/")[0] ?? "unknown";

describe("public raw-document allowlist", () => {
  test("covers exactly the 12 reviewed public skills", () => {
    expect(PUBLIC_SKILL_DOCS.length).toBe(12);
    for (const n of PUBLIC_SKILL_DOCS) expect(existsSync(`.agents/skills/${n}/SKILL.md`)).toBe(true);
  });
  test("every skill glob names one allowlisted skill; no wildcard over skill directories", () => {
    expect(skillGlobs.length).toBe(PUBLIC_SKILL_DOCS.length);
    for (const p of skillGlobs) {
      expect(skillNameOf(p)).not.toContain("*");
      expect(isPublicSkillDoc(skillNameOf(p))).toBe(true);
    }
    expect(new Set(skillGlobs.map(skillNameOf))).toEqual(new Set(PUBLIC_SKILL_DOCS));
  });
  test("a new or restored skill directory is not public merely by existing", () => {
    expect(isPublicSkillDoc("newly-restored-unreviewed-skill")).toBe(false);
    const unlisted = readdirSync(".agents/skills").filter((n) => !isPublicSkillDoc(n));
    expect(unlisted.length).toBeGreaterThan(0);
    for (const n of unlisted) expect(skillGlobs.some((p) => skillNameOf(p) === n)).toBe(false);
  });
  test("Causality Gundam bodies are never allowlisted", () => {
    for (const n of PUBLIC_SKILL_DOCS) expect(n.startsWith("atlas-") || n === "semantic-gravity").toBe(false);
  });
  test("actual new unreviewed files cannot match any viewer import", () => {
    const root = mkdtempSync(join(tmpdir(), "foundry-public-boundary-"));
    try {
      for (const name of ["system-architect", "newly-restored-unreviewed-skill", "atlas-continuity"]) {
        const dir = join(root, ".agents/skills", name);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "SKILL.md"), name);
      }
      const imported = skillGlobs.flatMap((pattern) => [...new Bun.Glob(pattern.replace(/^\.\.\/\.\.\//, "")).scanSync({ cwd: root })]);
      expect(imported).toEqual([".agents/skills/system-architect/SKILL.md"]);
    } finally { rmSync(root, { recursive: true, force: true }); }
  });
  test("tooling docs are explicit too", () => {
    const tooling = globPaths.filter((p) => p.includes("/tooling/"));
    expect(tooling.every((p) => !p.includes("*"))).toBe(true);
    expect(tooling.map((p) => (p.split("/tooling/")[1] ?? "").split("/")[0]).sort()).toEqual([...PUBLIC_TOOLING_DOCS].sort());
  });
});

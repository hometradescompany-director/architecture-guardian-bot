import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { projectPublicCatalog } from "./generate-public-catalog.mjs";

describe("public detailed-metadata custody", () => {
  test("new and untrusted fields cannot smuggle metadata or a paid flag into the public projection", () => {
    const canonical = JSON.parse(readFileSync("catalog/system-architect.json", "utf8"));
    const output = projectPublicCatalog({ ...canonical, paid: true, futureSecret: "private-sentinel", source: { projectId: "private-sentinel" } });
    expect(JSON.stringify(output)).not.toContain("private-sentinel");
    expect(output).not.toHaveProperty("paid");
    expect(output).not.toHaveProperty("source");
    expect(output).not.toHaveProperty("dependencies");
    expect(output).not.toHaveProperty("tests");
    expect(output).not.toHaveProperty("release");
  });
  test("public catalog projection exposes only summary fields, never detailed metadata", () => {
    const entries = JSON.parse(readFileSync("src/lib/public-catalog.generated.json", "utf8"));
    expect(entries.length).toBe(readdirSync("catalog").filter((f) => f.endsWith(".json")).length);
    for (const entry of entries) {
      expect(Object.keys(entry).sort()).toEqual(["artifactClass", "compatibility", "displayName", "lifecycleStatus", "name", "version"].sort());
      expect(Object.keys(entry.compatibility)).toEqual(["targets"]);
      const canonical = JSON.parse(readFileSync(`catalog/${entry.name}.json`, "utf8"));
      expect(entry.displayName).toBe(canonical.displayName);
      expect(entry.lifecycleStatus).toBe(canonical.lifecycleStatus);
    }
  });
  test("browser data layer never imports canonical catalog or release metadata", () => {
    const source = readFileSync("src/lib/foundry.ts", "utf8");
    expect(source).not.toContain('"../../catalog/*.json"');
    expect(source).not.toContain('"../../releases/*/*/*/release.json"');
  });
});
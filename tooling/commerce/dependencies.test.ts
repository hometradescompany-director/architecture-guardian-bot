import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { normalizeDependencies, normalizeDependency } from "../../src/lib/dependencies";

describe("dependency normalisation", () => {
  test("bare strings become readable records with unknown kind and standing", () => {
    expect(normalizeDependency("skill-exporter")).toEqual({ kind: "unknown", name: "skill-exporter", standing: "unknown", shape: "string" });
  });
  test("objects keep their stated fields and missing ones stay unknown", () => {
    expect(normalizeDependency({ kind: "suite", name: "X", standing: "draft", note: "n" })).toEqual({ kind: "suite", name: "X", standing: "draft", note: "n", shape: "object" });
    expect(normalizeDependency({ name: "Y" })).toMatchObject({ kind: "unknown", standing: "unknown", shape: "object" });
  });
  test("mixed arrays render in order; non-arrays and junk do not crash", () => {
    const out = normalizeDependencies(["a", { kind: "skill", name: "b", standing: "released" }, 7]);
    expect(out.map((d) => d.name)).toEqual(["a", "b", "unknown"]);
    expect(out[2]?.shape).toBe("unrecognised");
    expect(normalizeDependencies(undefined)).toEqual([]);
  });
  test("normalising never mutates canonical catalog JSON", () => {
    for (const f of readdirSync("catalog").filter((f) => f.endsWith(".json"))) {
      const raw = readFileSync(`catalog/${f}`, "utf8");
      const parsed = JSON.parse(raw);
      const before = JSON.stringify(parsed);
      normalizeDependencies(parsed.dependencies);
      expect(JSON.stringify(parsed)).toBe(before);
      expect(readFileSync(`catalog/${f}`, "utf8")).toBe(raw);
    }
  });
});

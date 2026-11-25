import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import {
  COLLECTIONS, PLANS, PREMIUM_ROADMAP, PRIVATE_ARTIFACT_PREFIXES, EVALUATION_KIT, isPurchasable,
} from "../../src/lib/commerce";

function requireValue<T>(value: T | undefined): T { if (value === undefined) throw new Error("Missing expected catalog value"); return value; }

const catalog = (n: string) => JSON.parse(readFileSync(`catalog/${n}.json`, "utf8"));

describe("commercial presentation boundary", () => {
  test("nothing is purchasable while billing is not configured", () => {
    for (const p of PLANS) {
      expect(isPurchasable(p)).toBe(false);
      for (const c of COLLECTIONS) expect(isPurchasable(p, c)).toBe(false);
    }
  });
  test("a collection without cleared rights is never purchasable, even for an available plan", () => {
    const plan = { ...requireValue(PLANS[2]), status: "available" as const };
    const pending = { ...requireValue(COLLECTIONS[0]), rightsReview: "pending_owner_review" as const };
    expect(isPurchasable(plan, pending)).toBe(false);
  });
  test("every priced or unpriced paid plan is presented as unavailable", () => {
    for (const p of PLANS.filter((p) => p.priceAud !== 0)) expect(p.status).toBe("proposed_unavailable");
  });
  test("every collection and premium member is a canonical catalog identity", () => {
    for (const m of [...COLLECTIONS, ...PREMIUM_ROADMAP].flatMap((c) => c.members))
      expect(existsSync(`catalog/${m}.json`)).toBe(true);
  });
  test("public collections hold no private-bodied skills", () => {
    for (const m of COLLECTIONS.flatMap((c) => c.members))
      expect(PRIVATE_ARTIFACT_PREFIXES.some((p) => m.startsWith(p))).toBe(false);
  });
  test("Causality Gundam is on the premium roadmap, gated, and its drafts are not promoted", () => {
    const g = requireValue(PREMIUM_ROADMAP.find((s) => s.slug === "causality-gundam"));
    expect(g.members.length).toBe(8);
    expect(g.status).toBe("planned");
    for (const m of g.members) expect(catalog(m).lifecycleStatus).toBe("draft");
    expect(g.gates.some((x) => /validation/i.test(x))).toBe(true);
    expect(g.gates.some((x) => /rights/i.test(x))).toBe(true);
    expect(g.gates.some((x) => /per-customer/i.test(x))).toBe(true);
  });
  test("copy no longer forbids ever selling private skills", () => {
    for (const f of ["src/lib/commerce.ts", "docs/commercial/product-plan.md"])
      expect(/never sold/i.test(readFileSync(f, "utf8"))).toBe(false);
  });
  test("evaluation kit metadata matches the committed exporter release", () => {
    const rel = JSON.parse(readFileSync(`releases/${EVALUATION_KIT.skill}/${EVALUATION_KIT.version}/${EVALUATION_KIT.target}/release.json`, "utf8"));
    expect(EVALUATION_KIT.contentHash).toBe(rel.contentHash);
    expect(existsSync(`public${EVALUATION_KIT.url}`)).toBe(true);
  });
  test("commerce module never globs skill bodies", () => {
    expect(readFileSync("src/lib/commerce.ts", "utf8").includes("import.meta.glob")).toBe(false);
  });
});

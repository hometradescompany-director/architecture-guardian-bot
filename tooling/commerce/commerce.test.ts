import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { COLLECTIONS, PLANS, PRIVATE_ARTIFACT_PREFIXES } from "../../src/lib/commerce";

describe("commercial presentation boundary", () => {
  test("proposed prices: Pro A$39, Teams A$149, one-off unset", () => {
    expect(PLANS.find((p) => p.id === "pro")?.priceAud).toBe(39);
    expect(PLANS.find((p) => p.id === "teams")?.priceAud).toBe(149);
    expect(PLANS.find((p) => p.id === "collection")?.priceAud).toBeNull();
  });
  test("no paid plan is available without billing", () => {
    for (const p of PLANS.filter((p) => p.priceAud !== 0)) expect(p.status).toBe("proposed_unavailable");
  });
  test("every collection member is a canonical catalog identity", () => {
    for (const c of COLLECTIONS) for (const m of c.members) expect(existsSync(`catalog/${m}.json`)).toBe(true);
  });
  test("private Causality Gundam skills are never in a collection", () => {
    for (const c of COLLECTIONS)
      for (const m of c.members) expect(PRIVATE_ARTIFACT_PREFIXES.some((p) => m.startsWith(p))).toBe(false);
  });
  test("no collection is cleared for sale without recorded review", () => {
    for (const c of COLLECTIONS) expect(c.rightsReview).toBe("pending_owner_review");
  });
  test("collection pages never read skill bodies", () => {
    const src = readFileSync("src/lib/commerce.ts", "utf8");
    expect(src.includes("import.meta.glob")).toBe(false);
  });
});

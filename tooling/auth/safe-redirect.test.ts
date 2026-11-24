import { describe, expect, test } from "bun:test";
import { safeRedirectPath } from "../../src/lib/auth/safe-redirect";

describe("safeRedirectPath", () => {
  test("keeps a local path with its query", () => {
    expect(safeRedirectPath("/artifact/system-architect?tab=1")).toBe("/artifact/system-architect?tab=1");
  });
  test("rejects another website", () => {
    expect(safeRedirectPath("https://evil.example/")).toBe("/account");
  });
  test("rejects protocol-relative and backslash tricks", () => {
    expect(safeRedirectPath("//evil.example")).toBe("/account");
    expect(safeRedirectPath("/\\evil.example")).toBe("/account");
  });
  test("never loops back to the sign-in page", () => {
    expect(safeRedirectPath("/auth")).toBe("/account");
  });
  test("falls back when missing", () => {
    expect(safeRedirectPath(undefined)).toBe("/account");
  });
});

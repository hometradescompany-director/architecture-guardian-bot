import { describe, expect, it } from "vitest";
import { safeRedirectPath } from "./safe-redirect";

describe("safeRedirectPath", () => {
  it("keeps a local path with its query", () => {
    expect(safeRedirectPath("/artifact/system-architect?tab=1")).toBe("/artifact/system-architect?tab=1");
  });
  it("rejects another website", () => {
    expect(safeRedirectPath("https://evil.example/")).toBe("/account");
  });
  it("rejects protocol-relative and backslash tricks", () => {
    expect(safeRedirectPath("//evil.example")).toBe("/account");
    expect(safeRedirectPath("/\\evil.example")).toBe("/account");
  });
  it("never loops back to the sign-in page", () => {
    expect(safeRedirectPath("/auth")).toBe("/account");
  });
  it("falls back when missing", () => {
    expect(safeRedirectPath(undefined)).toBe("/account");
  });
});

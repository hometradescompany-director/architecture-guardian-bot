import { describe, expect, test } from "bun:test";
import { handleArchitectureReview, type ReviewDependencies } from "../../src/lib/architecture-ai/review-handler.server";
import { readReviewStream, reviewInput, type ReviewEvent } from "../../src/lib/architecture-ai/review-contract";

const origin = "http://localhost:8080";
const input = { proposal: "Add a maintenance history page for each property.", context: "" };
function request(body: unknown = input, token = "test-token", caller = origin) {
  return new Request(`${origin}/api/architecture-review`, { method: "POST", headers: { origin: caller, "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) });
}
function deps(overrides: Partial<ReviewDependencies> = {}): ReviewDependencies {
  return { authenticate: async (token) => token === "test-token", getPause: async () => null, start: async () => new Response('{"type":"done"}\n'), ...overrides };
}

describe("architecture review security and gateway boundary", () => {
  test("missing and invalid auth never start a model call", async () => {
    let calls = 0;
    const d = deps({ start: async () => { calls++; return new Response(); } });
    for (const token of ["", "wrong-token"]) expect((await handleArchitectureReview(request(input, token), d)).status).toBe(401);
    expect(calls).toBe(0);
  });
  test("cross-origin requests are rejected before auth or AI", async () => {
    expect((await handleArchitectureReview(request(input, "test-token", "https://other.example"), deps())).status).toBe(403);
  });
  test("empty proposals and client-paid flags cannot bypass validation", async () => {
    for (const body of [{ proposal: "short" }, { ...input, paid: true }, { proposal: "x".repeat(6001) }]) {
      expect((await handleArchitectureReview(request(body), deps())).status).toBe(400);
    }
  });
  test("false Content-Length cannot allow an oversized streamed body", async () => {
    const stream = new ReadableStream({ start(c) { c.enqueue(new Uint8Array(40000)); c.close(); } });
    const req = new Request(`${origin}/api/architecture-review`, { method: "POST", headers: { origin, authorization: "Bearer test-token", "content-type": "application/json", "content-length": "1" }, body: stream, duplex: "half" } as RequestInit);
    expect((await handleArchitectureReview(req, deps())).status).toBe(413);
  });
  test("a persisted denial prevents gateway calls after a new request", async () => {
    let calls = 0;
    const d = deps({ getPause: async () => ({ status: 403, message: "Provider access is paused." }), start: async () => { calls++; return new Response(); } });
    expect((await handleArchitectureReview(request(), d)).status).toBe(403);
    expect(calls).toBe(0);
  });
  test("valid input forwards once, marks response private and never returns supplied auth", async () => {
    let calls = 0;
    const response = await handleArchitectureReview(request(), deps({ start: async (_request, data) => { calls++; expect(data).toEqual(input); return new Response('{"type":"text","delta":"Extend the existing capability."}\n{"type":"done"}\n'); } }));
    expect(calls).toBe(1);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.text()).not.toContain("test-token");
  });
  test("transport failure is terminal and never retries or exposes the raw error", async () => {
    let calls = 0;
    const response = await handleArchitectureReview(request(), deps({ start: async () => { calls++; throw new Error("private provider error"); } }));
    expect(response.status).toBe(503);
    expect(calls).toBe(1);
    expect(await response.text()).not.toContain("private provider error");
  });
  test("explicit cancellation reaches the model request signal and returns stopped", async () => {
    const controller = new AbortController();
    const req = new Request(request(), { signal: controller.signal });
    const response = await handleArchitectureReview(req, deps({ start: async (modelRequest) => {
      controller.abort();
      expect(modelRequest.signal.aborted).toBe(true);
      throw new DOMException("Stopped", "AbortError");
    } }));
    expect(response.status).toBe(499);
  });
});

describe("review input and split streaming", () => {
  test("proposal and evidence are bounded separately", () => {
    expect(reviewInput.safeParse({ proposal: "x".repeat(6000), context: "x".repeat(8000) }).success).toBe(true);
    expect(reviewInput.safeParse({ ...input, context: "x".repeat(8001) }).success).toBe(false);
  });
  test("split UTF-8 and multiple events produce incremental text then completion", async () => {
    const bytes = new TextEncoder().encode('{"type":"reasoning","delta":"Checking"}\n{"type":"text","delta":"Extend →"}\n{"type":"done"}\n');
    const events: ReviewEvent[] = [];
    await readReviewStream(new Response(new ReadableStream({ start(c) { for (const b of bytes) c.enqueue(new Uint8Array([b])); c.close(); } })), (e) => events.push(e));
    expect(events).toEqual([{ type: "reasoning", delta: "Checking" }, { type: "text", delta: "Extend →" }, { type: "done" }]);
  });
  test("terminal errors do not replay later text", async () => {
    const events: ReviewEvent[] = [];
    await readReviewStream(new Response('{"type":"error","status":403,"message":"Access denied"}\n{"type":"text","delta":"must not appear"}\n'), (e) => events.push(e));
    expect(events).toEqual([{ type: "error", status: 403, message: "Access denied" }]);
  });
});
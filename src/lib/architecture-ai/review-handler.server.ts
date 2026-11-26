import { reviewInput, type ReviewInput } from "./review-contract";

export interface GatewayPause { status: 402 | 403; message: string }
export interface ReviewDependencies {
  authenticate: (token: string) => Promise<boolean>;
  getPause: () => Promise<GatewayPause | null>;
  start: (request: Request, input: ReviewInput) => Promise<Response>;
}

function errorResponse(status: number, message: string) {
  return Response.json({ message }, { status, headers: { "cache-control": "no-store" } });
}

export async function handleArchitectureReview(request: Request, dependencies: ReviewDependencies): Promise<Response> {
  if (request.headers.get("origin") !== new URL(request.url).origin) return errorResponse(403, "Only same-site review requests are allowed.");
  const auth = request.headers.get("authorization") ?? "";
  if (!auth.startsWith("Bearer ") || auth.length <= 7) return errorResponse(401, "Sign in to review a proposed change.");
  try {
    if (!await dependencies.authenticate(auth.slice(7))) return errorResponse(401, "Your sign-in has expired. Sign in again.");
    const paused = await dependencies.getPause();
    if (paused) return errorResponse(paused.status, paused.message);
    if (!request.headers.get("content-type")?.startsWith("application/json")) return errorResponse(415, "Send the proposed change as JSON.");
    const reader = request.body?.getReader();
    if (!reader) return errorResponse(400, "Describe the proposed change.");
    let size = 0;
    const chunks: Uint8Array[] = [];
    try {
      while (true) {
        const part = await reader.read();
        if (part.done) break;
        size += part.value.byteLength;
        if (size > 32768) { await reader.cancel(); return errorResponse(413, "The proposed change and context are too large."); }
        chunks.push(part.value);
      }
    } finally { reader.releaseLock(); }
    const body = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
    let value: unknown;
    try { value = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body)); }
    catch { return errorResponse(400, "The proposed change could not be read."); }
    const parsed = reviewInput.safeParse(value);
    if (!parsed.success) return errorResponse(400, "Use 20–6,000 characters for the change and up to 8,000 for context.");
    const response = await dependencies.start(request, parsed.data);
    response.headers.set("cache-control", "no-store");
    return response;
  } catch {
    if (request.signal.aborted) return errorResponse(499, "Review stopped.");
    return errorResponse(503, "The review service is unavailable. Your proposed change has been kept in the form.");
  }
}
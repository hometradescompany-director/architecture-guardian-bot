import { createClient } from "@supabase/supabase-js";
import { createResponsesCall } from "./responses.server.ts";
import { REVIEW_INSTRUCTIONS, reviewMessage } from "./review-prompt.server";
import { getLovableAiGatewayResponseHeaders } from "./run-id.server.ts";
import type { ReviewDependencies } from "./review-handler.server";
import type { ReviewEvent } from "./review-contract";

async function pause(status: 402 | 403, message: string) {
  // Called only after the route has verified the requesting account. This is
  // privileged infrastructure state, not an ordinary user-data read.
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("architecture_review_gateway_state").upsert({
    id: "architecture-review", status_code: status,
    reason: status === 402 ? "credits" : "provider_denial", safe_message: message,
    blocked_at: new Date().toISOString(),
  });
  if (error) throw new Error("Could not persist AI pause state");
}

export function reviewDependencies(): ReviewDependencies {
  return {
    authenticate: async (token) => {
      const url = process.env["SUPABASE_URL"];
      const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
      if (!url || !key) throw new Error("Authentication is unavailable");
      const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("authorization") === `Bearer ${key}`) headers.delete("authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      } } });
      const { data, error } = await client.auth.getUser(token);
      return !error && Boolean(data.user);
    },
    getPause: async () => {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data, error } = await supabaseAdmin.from("architecture_review_gateway_state").select("status_code,safe_message").eq("id", "architecture-review").maybeSingle();
      if (error) throw new Error("AI availability could not be checked");
      return data ? { status: data.status_code === 402 ? 402 : 403, message: data.safe_message } : null;
    },
    start: async (request, input) => {
      const apiKey = process.env["LOVABLE_API_KEY"];
      if (!apiKey) return Response.json({ message: "Lovable AI is not configured for this app." }, { status: 503 });
      const abort = new AbortController();
      const stop = () => abort.abort();
      request.signal.addEventListener("abort", stop, { once: true });
      if (request.signal.aborted) abort.abort();
      const upstreamRequest = new Request(request.url, { headers: request.headers, signal: abort.signal });
      const call = createResponsesCall(upstreamRequest, { baseURL: "https://ai.gateway.lovable.dev/v1", apiKey, model: "openai/gpt-6-astra" }, [{ role: "user", content: reviewMessage(input) }], REVIEW_INSTRUCTIONS);
      const encoder = new TextEncoder();
      let cancelled = false;
      const body = new ReadableStream<Uint8Array>({
        async start(controller) {
          let hasText = false;
          const send = (event: ReviewEvent) => { if (!cancelled) controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`)); };
          try {
            for await (const part of call.result.fullStream) {
              if (part.type === "text-delta") { hasText = true; send({ type: "text", delta: part.text }); }
              else if (part.type === "reasoning-delta") send({ type: "reasoning", delta: part.text });
              else if (part.type === "error") {
                const failure = call.getFailure();
                if (failure?.status === 402 || failure?.status === 403) await pause(failure.status, failure.message);
                send({ type: "error", status: failure?.status ?? 503, message: failure?.message ?? "Lovable AI could not complete the review. No retry was made." });
                return;
              } else if (part.type === "finish" && part.finishReason === "content-filter") {
                send({ type: "error", status: 403, message: "The model declined this review. No retry was made." });
                return;
              } else if (part.type === "finish" && part.finishReason === "length") {
                send({ type: "error", status: 502, message: "The review reached its output limit. The partial assessment is retained; no retry was made." });
                return;
              }
            }
            if (abort.signal.aborted) send({ type: "stopped" });
            else if (!hasText) send({ type: "error", status: 502, message: "The model returned no assessment. No retry was made." });
            else send({ type: "done" });
          } catch {
            if (abort.signal.aborted) send({ type: "stopped" });
            else send({ type: "error", status: 503, message: "The AI connection was interrupted. No retry was made." });
          } finally {
            call.settleHeaders();
            request.signal.removeEventListener("abort", stop);
            if (!cancelled) controller.close();
          }
        },
        cancel() { cancelled = true; abort.abort(); },
      });
      await call.headersReady;
      const failure = call.getFailure();
      if (failure) {
        abort.abort();
        await body.cancel().catch(() => undefined);
        if (failure.status === 402 || failure.status === 403) await pause(failure.status, failure.message);
        return Response.json({ message: failure.message }, { status: failure.status });
      }
      const headers = getLovableAiGatewayResponseHeaders(undefined, { "content-type": "application/x-ndjson", "cache-control": "no-store", "x-content-type-options": "nosniff" });
      const runId = call.gateway.getRunId();
      if (runId) headers.set("X-Lovable-AIG-Run-ID", runId);
      return new Response(body, { headers });
    },
  };
}
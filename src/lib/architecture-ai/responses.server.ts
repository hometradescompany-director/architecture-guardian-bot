import { createOpenAI } from "@ai-sdk/openai";
import { streamText, type ModelMessage } from "ai";

import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayRunId,
  withLovableAiGatewayRunIdHeader,
} from "./run-id.server.ts";

export function createResponsesCall(
  request: Request,
  config: { baseURL: string; apiKey: string; model: string },
  messages: ModelMessage[],
  instructions?: string,
) {
  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(request));
  let failure: { status: number; message: string } | null = null;
  let resolveHeaders: () => void = () => {};
  const headersReady = new Promise<void>((resolve) => { resolveHeaders = resolve; });
  const provider = createOpenAI({
    baseURL: `${config.baseURL.replace(/\/+$/, "").replace(/\/v1$/, "")}/v1`,
    apiKey: config.apiKey,
    headers: { "Lovable-API-Key": config.apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: async (input, init) => {
      try {
        const upstream = await runIdFetch.fetch(input, init);
        if (!upstream.ok) {
          let message = "Lovable AI could not complete the review.";
          try {
            const payload = await upstream.clone().json() as { message?: unknown; error?: { message?: unknown } };
            const safe = payload.message ?? payload.error?.message;
            if (typeof safe === "string") message = safe.slice(0, 1000);
          } catch { /* Preserve status with a safe fallback, never raw response bodies. */ }
          failure = { status: upstream.status, message };
        }
        return upstream;
      } catch (error) {
        failure = { status: request.signal.aborted ? 499 : 503, message: request.signal.aborted ? "Review stopped." : "Lovable AI is unavailable. No retry was made." };
        throw error;
      } finally { resolveHeaders(); }
    },
  });
  const reasoning = config.model !== "openai/chat-latest";
  const result = streamText({
    model: provider.responses(config.model),
    // AI SDK 6 lacks `instructions`: rename this key to `system` there.
    ...(instructions ? { instructions } : {}),
    messages,
    abortSignal: request.signal,
    maxRetries: 0,
    onError: () => { /* Route returns safe terminal errors; do not log prompts or provider bodies. */ },
    maxOutputTokens: 8000,
    providerOptions: {
      openai: {
        store: false,
        ...(reasoning
          ? {
              forceReasoning: true,
              reasoningEffort: "low",
              reasoningSummary: "auto",
              include: ["reasoning.encrypted_content"],
            }
          : {}),
      },
    },
  });
  return {
    result,
    headersReady,
    settleHeaders: resolveHeaders,
    getFailure: () => failure,
    gateway: runIdFetch,
    response: () =>
      withLovableAiGatewayRunIdHeader(result.toUIMessageStreamResponse({ sendReasoning: true }), runIdFetch),
  };
}

import { z } from "zod";

export const reviewInput = z.object({
  proposal: z.string().trim().min(20, "Describe the change in at least 20 characters.").max(6000),
  context: z.string().trim().max(8000).default(""),
}).strict();
export type ReviewInput = z.infer<typeof reviewInput>;
export type ReviewEvent =
  | { type: "text" | "reasoning"; delta: string }
  | { type: "error"; message: string; status: number }
  | { type: "done" | "stopped" };

export async function readReviewStream(response: Response, receive: (event: ReviewEvent) => void) {
  if (!response.body) throw new Error("The review response was empty.");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let pending = "";
  let terminal = false;
  const consume = (line: string) => {
    if (!line.trim() || terminal) return;
    const event = JSON.parse(line) as ReviewEvent;
    if (event.type === "text" || event.type === "reasoning") {
      if (typeof event.delta !== "string") throw new Error("Invalid review response.");
    } else if (event.type === "error") {
      if (typeof event.message !== "string") throw new Error("Invalid review response.");
      terminal = true;
    } else if (event.type === "done" || event.type === "stopped") terminal = true;
    else throw new Error("Invalid review response.");
    receive(event);
  };
  try {
    while (!terminal) {
      const next = await reader.read();
      pending += decoder.decode(next.value, { stream: !next.done });
      let end = pending.indexOf("\n");
      while (end >= 0) {
        consume(pending.slice(0, end));
        pending = pending.slice(end + 1);
        end = pending.indexOf("\n");
      }
      if (pending.length > 65536) throw new Error("The review response was too large.");
      if (next.done) { consume(pending); break; }
    }
    if (!terminal) throw new Error("The review was interrupted before completion.");
  } finally {
    await reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
}
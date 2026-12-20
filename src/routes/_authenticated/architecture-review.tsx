import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Copy, Download, LoaderCircle, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Markdown } from "@/components/Markdown";
import { supabase } from "@/integrations/supabase/client";
import { readReviewStream, reviewInput } from "@/lib/architecture-ai/review-contract";

export const Route = createFileRoute("/_authenticated/architecture-review")({
  staticData: { sitemap: false },
  head: () => ({ meta: [
    { title: "HTC Hub change review — Skills Foundry" },
    { name: "description", content: "Assess a proposed HTC Hub change against its architecture, identify functionality to check and decide whether to extend an existing module." },
    { property: "og:title", content: "HTC Hub change review — Skills Foundry" },
    { property: "og:description", content: "An AI-assisted architecture assessment using the System Architect procedure and HTC Hub’s five pillars." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: ArchitectureReview,
});

function ArchitectureReview() {
  const [proposal, setProposal] = useState("");
  const [context, setContext] = useState("");
  const [report, setReport] = useState("");
  const [reasoning, setReasoning] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("Not reviewed");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);

  async function assess(event: React.FormEvent) {
    event.preventDefault();
    if (controller.current) return;
    setError("");
    const input = reviewInput.safeParse({ proposal, context });
    if (!input.success) { setError("Describe the change in 20–6,000 characters; context can be up to 8,000 characters."); return; }
    const abort = new AbortController();
    controller.current = abort;
    setPending(true);
    setReport("");
    setReasoning("");
    setCopied(false);
    setStatus("Assessing architectural fit");
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) throw new Error("Your sign-in has expired. Sign in again.");
      const response = await fetch("/api/architecture-review", {
        method: "POST", signal: abort.signal,
        headers: { "content-type": "application/json", authorization: `Bearer ${data.session.access_token}` },
        body: JSON.stringify(input.data),
      });
      if (!response.ok) {
        const payload = await response.json() as { message?: string };
        throw new Error(payload.message || "The review service is unavailable.");
      }
      await readReviewStream(response, (part) => {
        if (part.type === "text") { setReport((text) => text + part.delta); setStatus("Review in progress"); }
        else if (part.type === "reasoning") setReasoning((text) => text + part.delta);
        else if (part.type === "error") { setError(part.message); setStatus("Review not completed"); }
        else if (part.type === "stopped") setStatus("Stopped — partial review");
        else if (part.type === "done") setStatus("Review complete — human decision required");
      });
    } catch (caught) {
      if (abort.signal.aborted) setStatus("Stopped — partial review");
      else { setError(caught instanceof Error ? caught.message : "The review could not be completed."); setStatus("Review not completed"); }
    } finally {
      controller.current = null;
      setPending(false);
    }
  }

  function download() {
    const blob = new Blob([`# HTC Hub architecture review\n\nStatus: ${status}\n\n## Proposed change\n${proposal}\n\n## Assessment\n${report}\n\nAI-assisted review. Supplied context is not independently verified; no HTC Hub repository was inspected.\n`], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "htc-hub-architecture-review.md"; link.click();
    URL.revokeObjectURL(url);
  }

  return <main className="mx-auto max-w-6xl px-6 py-12">
    <p className="font-mono text-xs uppercase text-muted-foreground">System Architect · Lovable AI</p>
    <h1 className="mt-3 text-3xl font-semibold text-foreground">HTC Hub change review</h1>
    <p className="mt-3 max-w-3xl text-sm text-muted-foreground">Operations · Intelligence · Communication · Strategy · Steward</p>
    <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <form onSubmit={(event) => void assess(event)} className="min-w-0 space-y-6">
        <div>
          <Label htmlFor="proposal">Proposed HTC Hub change</Label>
          <Textarea id="proposal" value={proposal} maxLength={6000} disabled={pending} onChange={(event) => setProposal(event.target.value)} className="mt-3 min-h-48 resize-y" placeholder="Describe the outcome, who needs it, and what you propose changing…" />
          <p className="mt-2 text-right font-mono text-xs text-muted-foreground">{proposal.length.toLocaleString()} / 6,000</p>
        </div>
        <div>
          <Label htmlFor="context">Existing functionality or search findings <span className="font-normal text-muted-foreground">(optional)</span></Label>
          <Textarea id="context" value={context} maxLength={8000} disabled={pending} onChange={(event) => setContext(event.target.value)} className="mt-3 min-h-36 resize-y" placeholder="Paste relevant module names, event contracts or search findings. Leave out secrets and personal information." />
          <p className="mt-2 text-xs text-muted-foreground">No HTC Hub repository is connected. Supplied findings are not independently verified. Reviews use workspace AI credits; proposals and answers are not stored by this app.</p>
        </div>
        {error && <p role="alert" className="border-l-2 border-destructive pl-3 text-sm text-destructive">{error}</p>}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={pending || proposal.trim().length < 20}>
            {pending ? <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" /> : <ArrowRight className="size-4" />}
            {pending ? "Assessing…" : "Assess change"}
          </Button>
          {pending && <Button type="button" variant="outline" onClick={() => controller.current?.abort()}><Square className="size-4" />Stop</Button>}
          {!pending && !proposal && <Button type="button" variant="ghost" onClick={() => setProposal("Add a maintenance history page for each property. Show completed jobs, inspections and repairs, and avoid entering the same information twice.")}>Load example</Button>}
        </div>
      </form>
      <section className="min-w-0 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0" aria-label="Architecture assessment">
        <div className="flex items-start justify-between gap-3">
          <div><h2 className="text-lg font-semibold text-foreground">Architecture assessment</h2><p aria-live="polite" className="mt-2 text-xs text-muted-foreground">{status}</p></div>
          {report && <div className="flex shrink-0 gap-1">
            <Button type="button" variant="ghost" size="icon" title={copied ? "Copied" : "Copy assessment"} aria-label="Copy assessment" onClick={() => void navigator.clipboard.writeText(report).then(() => setCopied(true)).catch(() => setError("The assessment could not be copied."))}><Copy className="size-4" /></Button>
            <Button type="button" variant="ghost" size="icon" title="Download assessment" aria-label="Download assessment" onClick={download}><Download className="size-4" /></Button>
          </div>}
        </div>
        {reasoning && <details className="mt-5 border-b border-border pb-4"><summary className="cursor-pointer text-xs text-muted-foreground">Model reasoning summary</summary><p className="mt-3 whitespace-pre-wrap break-words text-xs leading-relaxed text-muted-foreground">{reasoning}</p></details>}
        {report ? <div className="mt-6 break-words"><Markdown source={report} /></div> : <p className="mt-8 text-sm text-muted-foreground">{pending ? "Waiting for the model’s assessment…" : "No assessment yet."}</p>}
      </section>
    </div>
  </main>;
}
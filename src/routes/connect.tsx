import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CopyBlock, EvaluationKitDownload, Eyebrow, SiteFooter, Tag } from "@/components/site/bits";

export const Route = createFileRoute("/connect")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Connect & get started — Skills Foundry" },
      { name: "description", content: "Install a portable SKILL.md, connect the private Causality Gundam read-only server, or package a plugin. What works today and what is planned." },
      { property: "og:title", content: "Connect & get started — Skills Foundry" },
      { property: "og:description", content: "Ways to use Foundry skills today, and what is still planned." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://swarm.enterprises/connect" }],
  }),
  component: Connect,
});

const PRODUCTION_ORIGIN = "https://architecture-guardian-bot.lovable.app";
const PRODUCTION_MCP_URL = `${PRODUCTION_ORIGIN}/mcp`;
const EXPORT_TARGETS = ["atlas", "atlas-windows", "generic", "google-cloud", "harmony-hub", "htc-hub", "lovable", "openai"];

function Step({ n, title, status, children }: { n: number; title: string; status: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[220px_1fr]">
      <div>
        <p className="font-mono text-xs text-muted-foreground">0{n}</p>
        <h2 className="mt-1 text-lg font-semibold text-foreground">{title}</h2>
        <div className="mt-2">{status}</div>
      </div>
      <div className="min-w-0 space-y-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function Connect() {
  // External connectors must use the production URL (docs/integrations/causality-gundam-mcp.md).
  // The current page's own address is shown separately only when it differs (e.g. a preview).
  const [origin, setOrigin] = useState<string | null>(null);
  useEffect(() => setOrigin(window.location.origin), []);
  const currentUrl = origin && origin !== PRODUCTION_ORIGIN ? new URL("/mcp", origin).toString() : null;
  return (
    <main className="bg-background">
      <div className="mx-auto max-w-5xl px-6 py-14">
        <Eyebrow>Connect</Eyebrow>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">Get started</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Five paths, labelled by what is actually working. Nothing here needs payment.
        </p>

        <Step n={1} title="Free evaluation kit" status={<Tag tone="accent">available</Tag>}>
          <p>
            Download System Architect 2.0.0, exported for the generic target. Unpack it and follow INSTALL.md: copy the
            <code className="mx-1 font-mono text-foreground">skill/</code>folder into your assistant’s skills folder as
            <code className="mx-1 font-mono text-foreground">system-architect</code>.
          </p>
          <EvaluationKitDownload />
        </Step>

        <Step n={2} title="Portable SKILL.md (any public skill)" status={<Tag tone="accent">available</Tag>}>
          <p>
            Every public skill in the <Link to="/catalog" className="text-primary hover:underline">catalog</Link> shows its
            SKILL.md and bundled files. Place the folder where your assistant loads skills:
          </p>
          <CopyBlock label="Folder layout (example)" value={".agents/skills/<skill-name>/SKILL.md\n.agents/skills/<skill-name>/references/…"} />
          <p>Each assistant’s loader differs; the files themselves are what we verify, not every assistant’s loader.</p>
        </Step>

        <Step n={3} title="Causality Gundam read-only server" status={<Tag>private · invited key holders</Tag>}>
          <p>
            A private, read-only MCP server exposing eight Causality Gundam methodologies. Every request needs the access key
            the owner gives you; without it the server answers “unauthorised”. The methods run in your assistant, not on our server.
          </p>
          <CopyBlock label="Production server URL (use this in ChatGPT, Claude and other connectors)" value={PRODUCTION_MCP_URL} />
          <CopyBlock label="Authentication header" value={"Authorization: Bearer <YOUR_ACCESS_KEY>"} />
          {currentUrl && (
            <div className="rounded-md border border-dashed border-border p-3 text-xs">
              <p className="font-medium text-foreground">You are viewing a non-production copy of this site.</p>
              <p className="mt-1">
                Its own address is <code className="break-all font-mono">{currentUrl}</code>. Preview copies may sit behind a
                sign-in page, which outside connectors cannot pass — connect to the production URL above instead.
              </p>
            </div>
          )}
          <p>
            Verified with the official MCP client against production on 6 Oct 2026. Connecting it inside ChatGPT or other
            assistants has not been verified yet.
          </p>
        </Step>

        <Step n={4} title="Export and plugin packaging" status={<Tag>repository tooling</Tag>}>
          <p>
            <strong className="text-foreground">Portable skill export.</strong> The Foundry exporter validates one skill and
            writes a hashed release for a Foundry target profile. Run it in the repository with a skill name and a target:
          </p>
          <CopyBlock label="Export command (tested)" value={"node tooling/skill-exporter/index.mjs system-architect --target generic"} />
          <p>
            Targets are Foundry profiles, not a list of supported assistant vendors:{" "}
            <span className="font-mono text-xs text-foreground">{EXPORT_TARGETS.join(", ")}</span>. Today only{" "}
            <Link to="/artifact/$name" params={{ name: "system-architect" }} className="text-primary hover:underline">System Architect 2.0.0</Link>{" "}
            has exported releases.
          </p>
          <p>
            <strong className="text-foreground">Codex plugin package.</strong> Separate from exports: Causality Gundam is
            packaged as an installable Codex plugin (<span className="font-mono text-xs">plugins/causality-gundam</span>) in the
            private repository. It is not publicly downloadable.
          </p>
        </Step>

        <Step n={5} title="GitHub pull-request review" status={<Tag tone="warn">planned · not built</Tag>}>
          <p>
            An automated reviewer applying the <Link to="/collections/$slug" params={{ slug: "architecture-guardian" }} className="text-primary hover:underline">Architecture Guardian</Link> procedures
            to pull requests is planned. It does not exist yet and nothing is enforcing reviews today.
          </p>
        </Step>
      </div>
      <SiteFooter />
    </main>
  );
}

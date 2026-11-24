import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CopyBlock, Eyebrow, SiteFooter, Tag } from "@/components/site/bits";

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Connect & get started — Skills Foundry" },
      { name: "description", content: "Install a portable SKILL.md, connect the private Causality Gundam read-only server, or package a plugin. What works today and what is planned." },
      { property: "og:title", content: "Connect & get started — Skills Foundry" },
      { property: "og:description", content: "Ways to use Foundry skills today, and what is still planned." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Connect,
});

function Step({ n, title, status, children }: { n: number; title: string; status: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 md:grid-cols-[220px_1fr]">
      <div>
        <p className="font-mono text-xs text-muted-foreground">0{n}</p>
        <h2 className="mt-1 text-lg font-semibold text-foreground">{title}</h2>
        <div className="mt-2">{status}</div>
      </div>
      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function Connect() {
  const [origin, setOrigin] = useState("https://architecture-guardian-bot.lovable.app");
  useEffect(() => setOrigin(window.location.origin), []);
  const mcpUrl = new URL("/mcp", origin).toString();
  return (
    <main className="bg-background">
      <div className="mx-auto max-w-5xl px-6 py-14">
        <Eyebrow>Connect</Eyebrow>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">Get started</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Four paths, labelled by what is actually working. Nothing here needs payment.
        </p>

        <Step n={1} title="Portable SKILL.md" status={<Tag tone="accent">available</Tag>}>
          <p>
            Open any skill in the <Link to="/catalog" className="text-primary hover:underline">catalog</Link>, read its
            SKILL.md and bundled files, and place the folder where your assistant loads skills. Common locations:
          </p>
          <CopyBlock label="Folder layout (example)" value={".agents/skills/<skill-name>/SKILL.md\n.agents/skills/<skill-name>/references/…"} />
          <p>Assistant-specific skill loading varies; only the files themselves are verified here, not each assistant’s loader.</p>
        </Step>

        <Step n={2} title="Causality Gundam read-only server" status={<Tag>private · invited key holders</Tag>}>
          <p>
            A private, read-only MCP server exposing eight Causality Gundam methodologies. Every request needs the access key
            the owner gives you; without it the server answers “unauthorised”. The methods run in your assistant, not on our server.
          </p>
          <CopyBlock label="Server URL" value={mcpUrl} />
          <CopyBlock label="Authentication header" value={"Authorization: Bearer <YOUR_ACCESS_KEY>"} />
          <p>
            Verified with the official MCP client against production on 6 Oct 2026. Connecting it inside ChatGPT or other
            assistants has not been verified yet.
          </p>
        </Step>

        <Step n={3} title="Plugin packaging" status={<Tag>repository tooling</Tag>}>
          <p>
            Skills are exported per target (Atlas, Lovable, OpenAI and others) by the Foundry exporter, which writes a release with a
            content hash. Today only <Link to="/artifact/$name" params={{ name: "system-architect" }} className="text-primary hover:underline">System Architect 2.0.0</Link> has an exported release.
          </p>
          <CopyBlock label="Export command (run in the repository)" value={"bun run skill:export"} />
        </Step>

        <Step n={4} title="GitHub pull-request review" status={<Tag tone="warn">planned · not built</Tag>}>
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

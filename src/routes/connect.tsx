import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CopyBlock, EvaluationKitDownload, Eyebrow, SiteFooter, Tag } from "@/components/site/bits";

export const Route = createFileRoute("/connect")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Connect & get started — Skills Foundry" },
      { name: "description", content: "Install the free System Architect evaluation kit: prerequisites, step-by-step setup for Codex and Claude Code, and a first-use architecture review example." },
      { property: "og:title", content: "Connect & get started — Skills Foundry" },
      { property: "og:description", content: "Download, unpack and install System Architect, then try your first architecture review. Includes prerequisites and troubleshooting." },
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
          <div id="system-architect-install" className="scroll-mt-28">
            <h2 className="text-lg font-semibold text-foreground">Install System Architect</h2>
            <p className="mt-2">One portable skill, exported for the generic Foundry target — not a plugin or a whole collection.</p>
          </div>
          <EvaluationKitDownload />
          <div className="border-y border-border py-4">
            <h3 className="font-semibold text-foreground">Before you start</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>A local AI coding assistant that loads SKILL.md folders, such as Codex or Claude Code, already installed and signed in. A browser chat alone does not load these local folders.</li>
              <li>A project folder you can open in that assistant, with permission to read its code and create a skills folder. Use a test project or a clean branch for your first try.</li>
              <li>An archive utility that opens .tar.gz files, or a terminal with <code className="font-mono text-foreground">tar</code>. The optional commands below use a macOS/Linux-style shell.</li>
              <li>No Foundry account, MCP key, checkout or Node.js is needed for this download. Your assistant’s own account and model usage costs still apply.</li>
            </ul>
          </div>
          <ol className="space-y-7">
            <li>
              <h3 className="font-semibold text-foreground">1. Download and unpack</h3>
              <p className="mt-2">Save the archive using the download above. Open it with your archive utility and extract it. You should get a folder named <code className="break-all font-mono text-foreground">system-architect-2.0.0-generic</code>.</p>
              <div className="mt-3"><CopyBlock label="Optional terminal extraction — run in the download folder" value={"tar -xzf system-architect-2.0.0-generic-evaluation-licensed.tar.gz"} /></div>
            </li>
            <li>
              <h3 className="font-semibold text-foreground">2. Review the files</h3>
              <p className="mt-2">Read INSTALL.md, LICENSE.txt and the skill before using it. The licence permits personal and internal commercial use, not skill resale or redistribution. Keep LICENSE.txt with your internal copies and release.json as the provenance and content-hash record. Inside <code className="font-mono text-foreground">skill/</code> you should find:</p>
              <div className="mt-3"><CopyBlock label="Exported skill contents" value={"skill/SKILL.md\nskill/agents/openai.yaml\nskill/references/spine-placement.md"} /></div>
              <p className="mt-2">The reference and agent metadata belong with SKILL.md; do not copy just the Markdown file.</p>
            </li>
            <li>
              <h3 className="font-semibold text-foreground">3. Put the skill in your project</h3>
              <p className="mt-2">Choose the folder your assistant reads. For a project-local installation, copy the extracted <code className="font-mono text-foreground">skill</code> folder into the destination below and rename it <code className="font-mono text-foreground">system-architect</code>.</p>
              <dl className="mt-3 space-y-3">
                <div><dt className="font-medium text-foreground">Codex</dt><dd className="break-all font-mono text-xs">YOUR_PROJECT/.agents/skills/system-architect/</dd></div>
                <div><dt className="font-medium text-foreground">Claude Code</dt><dd className="break-all font-mono text-xs">YOUR_PROJECT/.claude/skills/system-architect/</dd></div>
              </dl>
              <p className="mt-3">Create the parent folders if they do not exist. If System Architect is already installed, compare versions and back up your existing copy first — do not blindly overwrite it. Other assistants may use different paths; follow their documented skill-folder convention.</p>
              <p className="mt-2">Check that SKILL.md sits directly inside <code className="font-mono text-foreground">system-architect/</code>, not inside an extra <code className="font-mono text-foreground">skill/</code> subfolder. Keep INSTALL.md and release.json with your original extracted package.</p>
            </li>
            <li>
              <h3 className="font-semibold text-foreground">4. Reload your assistant</h3>
              <p className="mt-2">Open the project in your coding assistant and start a fresh session or reload it according to its documentation. Ask it to use the local System Architect skill. If it cannot find it, check the destination path and that the assistant has access to this project.</p>
            </li>
            <li>
              <h3 className="font-semibold text-foreground">5. Try a review before changing code</h3>
              <p className="mt-2">Paste this into your assistant with the project open:</p>
              <div className="mt-3"><CopyBlock label="First-use example" value={"Use the local system-architect skill to review this request: add a maintenance history page for each property. Do not edit code yet.\n\nSearch this project for existing property, job and maintenance capabilities, including serviced, repaired, inspected and job.completed events. Report what exists. Then answer: what would this change own, what would it read, what events would it emit, and what relationships would it maintain? Recommend extending an existing capability before creating a new module. State anything you cannot verify."} /></div>
              <p className="mt-3">A useful first result names the files or capabilities it actually found, answers the four ownership questions, and explains whether an extension is enough. If your project already has job-completion events linked to properties, it may recommend deriving history from them rather than storing the same facts again. If those capabilities are absent, it should say so, not invent them.</p>
              <p className="mt-2">Review the recommendation before authorising changes. The skill guides your assistant; it is not an automatic enforcer or a guarantee of correct architecture.</p>
            </li>
          </ol>
          <div className="border-t border-border pt-4">
            <h3 className="font-semibold text-foreground">If it does not load</h3>
            <p className="mt-2">Check the folder spelling, remove any extra nesting, confirm all three files were copied, and restart in the correct project. Ask the assistant to read the installed SKILL.md explicitly if automatic discovery fails. Local loader behavior varies by assistant and version; we verify package contents, not every vendor’s runtime.</p>
            <p className="mt-2">To remove the evaluation, delete only the installed <code className="font-mono text-foreground">system-architect</code> folder you created and reload the assistant. Leave the rest of your project untouched.</p>
          </div>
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

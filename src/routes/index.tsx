import { createFileRoute, Link } from "@tanstack/react-router";
import { artifacts, artifactByName } from "@/lib/foundry";
import { COLLECTIONS } from "@/lib/commerce";
import { EvaluationKitDownload, Eyebrow, SiteFooter, Tag } from "@/components/site/bits";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Free AI Skills & Engineering Procedures | Skills Foundry" },
      {
        name: "description",
        content:
          "Explore portable SKILL.md files and versioned engineering procedures. Download the free System Architect starter skill with step-by-step installation instructions.",
      },
      { property: "og:title", content: "Free AI Skills & Engineering Procedures | Skills Foundry" },
      {
        property: "og:description",
        content: "Explore portable SKILL.md files and versioned engineering procedures. Download the free System Architect starter skill with step-by-step installation instructions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://swarm.enterprises/" }],
  }),
  component: Landing,
});

const OUTCOMES = [
  {
    title: "Changes that fit the system",
    body: "Your assistant searches what exists, extends it, and keeps events and data normalised instead of bolting on parallel modules.",
  },
  {
    title: "Claims you can trace",
    body: "Every skill records where it came from, what was tested and what is still unknown — typed absence, not guesswork.",
  },
  {
    title: "Your own practice, packaged",
    body: "Harvest working procedures into versioned skills, lint them, and export per-target releases with content hashes.",
  },
];

function Landing() {
  const publicSkills = artifacts.filter((a) => a.document !== null || a.entry.artifactClass === "tooling");
  const tested = artifacts.filter((a) => a.entry.lifecycleStatus === "tested" || a.entry.lifecycleStatus === "released").length;
  return (
    <main className="bg-background">
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
          <div>
            <Eyebrow>Skills Foundry · Endless Technologies</Eyebrow>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              Engineering procedures your AI assistant can actually follow.
            </h1>
            <p className="mt-4 text-base font-medium text-foreground">Free AI skills. Built for real engineering.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Start with the free System Architect skill. Paid plans and collections are coming.
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Portable SKILL.md procedures for architecture, provenance and release — each one versioned, with its
              public summary and lifecycle on the page. Use them in the assistant you already have.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/catalog" className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                Browse skills
              </Link>
              <Link to="/collections" className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted">
                Explore collections
              </Link>
              <Link to="/connect" className="rounded-md px-5 py-2.5 text-sm font-medium text-foreground hover:underline">
                Connect →
              </Link>
            </div>
            <div className="mt-8"><EvaluationKitDownload compact /></div>
            <a
              href="https://github.com/hometradescompany-director/open-skills-library"
              aria-labelledby="open-skills-library-title"
              aria-describedby="open-skills-library-description"
              className="mt-6 block rounded-xl border border-border bg-card p-5 hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span id="open-skills-library-title" className="text-base font-semibold text-primary">Open Skills Library</span>
              <p id="open-skills-library-description" className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Free foundational agent skills — source, licence and installation instructions.
              </p>
            </a>
          </div>
          <dl className="grid grid-cols-2 gap-px self-end overflow-hidden rounded-xl border border-border bg-border font-mono text-xs">
            {[
              [artifacts.length, "catalog artifacts"],
              [tested, "tested or released"],
              [publicSkills.length, "publicly readable"],
              [COLLECTIONS.length, "collections"],
            ].map(([n, l]) => (
              <div key={String(l)} className="bg-card p-5">
                <dt className="text-muted-foreground">{l}</dt>
                <dd className="mt-2 text-2xl font-semibold text-foreground">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Eyebrow>What you get</Eyebrow>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {OUTCOMES.map((o) => (
            <div key={o.title} className="border-t-2 border-primary pt-4">
              <h2 className="text-base font-semibold text-foreground">{o.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Collections</Eyebrow>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Three bundles from the current catalog</h2>
            </div>
            <Link to="/collections" className="text-sm font-medium text-primary hover:underline">All collections →</Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {COLLECTIONS.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/collections/$slug"
                  params={{ slug: c.slug }}
                  className="flex h-full flex-col rounded-xl border border-border bg-card p-5 hover:border-primary/50"
                >
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{c.name}</h3>
                    {c.flagship && <Tag tone="accent">flagship</Tag>}
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.tagline}</p>
                  <p className="mt-4 font-mono text-[11px] text-muted-foreground">
                    {c.members.length} artifacts ·{" "}
                    {c.members.filter((m) => artifactByName(m)?.entry.lifecycleStatus === "released").length} released
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Eyebrow>Where things stand</Eyebrow>
        <div className="mt-6 grid gap-6 text-sm leading-relaxed md:grid-cols-2">
          <div className="rounded-xl border border-border p-5">
            <h2 className="font-semibold text-foreground">Available now</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">
              <li>Free System Architect evaluation kit (download)</li>
              <li>Free browsing of public names, summaries and lifecycle</li>
              <li>Free account sign-in</li>
              <li>A private, key-protected read-only connection for the Causality Gundam methods (invited users)</li>
            </ul>
          </div>
          <div className="rounded-xl border border-border p-5">
            <h2 className="font-semibold text-foreground">Not yet available</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">
              <li>Paid plans and collection purchases — coming, with provisional AUD prices</li>
              <li>Causality Gundam premium suite — planned for licensed customers</li>
              <li>Automatic pull-request review — planned, not built</li>
            </ul>
            <Link to="/pricing" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">See pricing →</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { collectionBySlug, BYO_MODEL_NOTE } from "@/lib/commerce";
import { artifactByName, releasesFor } from "@/lib/foundry";
import { Eyebrow, SiteFooter, Tag, EvaluationKitDownload } from "@/components/site/bits";

export const Route = createFileRoute("/collections/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const c = collectionBySlug(params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData, params }) => {
    const title = loaderData ? `${loaderData.name} collection — Skills Foundry` : "Collection — Skills Foundry";
    const description = loaderData?.outcome ?? "A Skills Foundry collection.";
    return {
      meta: [
        { title },
        { name: "description", content: description.slice(0, 155) },
        { property: "og:title", content: title },
        { property: "og:description", content: description.slice(0, 155) },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: `https://swarm.enterprises/collections/${encodeURIComponent(params.slug)}` }],
    };
  },
  notFoundComponent: () => (
    <main className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="text-sm text-muted-foreground">No collection by that name.</p>
      <Link to="/collections" className="mt-4 inline-block text-sm text-primary hover:underline">All collections</Link>
    </main>
  ),
  errorComponent: ({ error }) => <div role="alert" className="p-6">{error instanceof Error ? error.message : String(error)}</div>,
  component: CollectionDetail,
});

function deliveryFor(name: string): string {
  const rel = releasesFor(name);
  if (rel.length) return `Exported release: ${rel.map((r) => `${r.version} → ${r.target}`).join(", ")}`;
  const a = artifactByName(name);
  if (a?.entry.artifactClass === "tooling") return `Repository tooling (tooling/${name}); no packaged release`;
  if (a?.document) return "Readable on its artifact page; no exported release yet";
  return "Not publicly readable; no exported release";
}

function CollectionDetail() {
  const c = Route.useLoaderData();
  const members = c.members.map((m) => ({ name: m, artifact: artifactByName(m) }));
  return (
    <main className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <Link to="/collections" className="text-xs text-muted-foreground hover:text-foreground">← Collections</Link>
        <div className="mt-4"><Eyebrow>Collection</Eyebrow></div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">{c.name}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{c.outcome}</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border p-5 text-sm">
            <h2 className="font-semibold text-foreground">Availability</h2>
            <p className="mt-2 text-muted-foreground">Browse the public skills now. System Architect is available as one free evaluation kit; paid collections are coming.</p>
            <p className="mt-2 text-xs text-muted-foreground">{BYO_MODEL_NOTE}</p>
          </div>
          <div className="rounded-xl border border-border p-5 text-sm">
            <h2 className="font-semibold text-foreground">Rights &amp; release review</h2>
            <p className="mt-2 text-muted-foreground">{c.rightsNote}</p>
          </div>
        </div>

        {c.slug === "architecture-guardian" && (
          <div className="mt-4"><EvaluationKitDownload /></div>
        )}

        {c.planned && (
          <div className="mt-4 rounded-xl border border-dashed border-border p-5 text-sm">
            <h2 className="font-semibold text-foreground">Planned, not built</h2>
            <ul className="mt-2 list-disc pl-5 text-muted-foreground">{c.planned.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        )}

        <h2 className="mt-12 text-sm font-semibold uppercase tracking-wide text-foreground">Included artifacts</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-muted/50 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2 font-medium">Artifact</th>
                <th className="px-4 py-2 font-medium">Version</th>
                <th className="px-4 py-2 font-medium">Lifecycle</th>
                <th className="px-4 py-2 font-medium">Validation</th>
                <th className="px-4 py-2 font-medium">Delivery</th>
              </tr>
            </thead>
            <tbody>
              {members.map(({ name, artifact }) => (
                <tr key={name} className="border-t border-border align-top">
                  <td className="px-4 py-3">
                    {artifact ? (
                      <Link to="/artifact/$name" params={{ name }} className="font-medium text-foreground hover:text-primary">
                        {artifact.entry.displayName}
                      </Link>
                    ) : (
                      <span className="italic text-muted-foreground">{name} — not in catalog</span>
                    )}
                    <div className="font-mono text-[11px] text-muted-foreground">{name}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{artifact?.entry.version ?? "unknown"}</td>
                  <td className="px-4 py-3">
                    <Tag tone={artifact?.entry.lifecycleStatus === "released" ? "accent" : "muted"}>
                      {artifact?.entry.lifecycleStatus ?? "unknown"}
                    </Tag>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{artifact?.entry.tests.status ?? "unknown"}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{deliveryFor(name)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/connect" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">How to use these</Link>
          <Link to="/pricing" className="rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted">Proposed pricing</Link>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}

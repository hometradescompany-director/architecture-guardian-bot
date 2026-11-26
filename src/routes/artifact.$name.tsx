import { EvaluationKitDownload } from "@/components/site/bits";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Markdown } from "@/components/Markdown";
import { artifactByName, stripFrontmatter } from "@/lib/foundry";

export const Route = createFileRoute("/artifact/$name")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const artifact = artifactByName(params.name);
    if (!artifact) throw notFound();
    return artifact;
  },
  head: ({ loaderData, params }) => {
    const url = `https://swarm.enterprises/artifact/${encodeURIComponent(params.name)}`;
    const title = loaderData
      ? `${loaderData.entry.displayName} — Skills Foundry`
      : "Skills Foundry";
    const description =
      loaderData?.description ||
      "A reusable Skills Foundry engineering procedure.";
    return {
      meta: [
        { title },
        { name: "description", content: description.slice(0, 155) },
        { property: "og:title", content: title },
        { property: "og:description", content: description.slice(0, 155) },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ArtifactDetail,
});

function ArtifactDetail() {
  const { entry, document, files, openaiYaml } = Route.useLoaderData();

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <Link
          to="/catalog"
          className="font-mono text-xs text-muted-foreground underline-offset-4 hover:underline"
        >
          ← all artifacts
        </Link>

        <header className="mt-6 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
              {entry.artifactClass}
            </span>
            <span className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
              v{entry.version}
            </span>
            <span className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
              {entry.lifecycleStatus}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
            {entry.displayName}
          </h1>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{entry.name}</p>
          {Route.useLoaderData().description && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {Route.useLoaderData().description}
            </p>
          )}
        </header>

        {entry.name === "system-architect" && <div className="mt-6"><EvaluationKitDownload /></div>}

        <section className="mt-8 border-y border-border py-6">
          <h2 className="text-sm font-semibold text-foreground">Detailed artifact metadata</h2>
          <p className="mt-2 text-sm text-muted-foreground">Provenance, dependencies, validation details and release records are reserved for paid accounts. Paid access is coming; signing in to a free account does not unlock these records.</p>
          <Link to="/pricing" className="mt-3 inline-block text-sm text-primary underline underline-offset-4">View upcoming plans</Link>
          {entry.name === "system-architect" && <p className="mt-3 text-xs text-muted-foreground">The free evaluation kit includes its own licence and release record so you can verify the files you download.</p>}
        </section>

        {files.length > 0 && (
          <section className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              Files in the artifact
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {files.map((f) => (
                <li
                  key={f}
                  className="rounded-md border border-border bg-muted/40 px-2 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {f}
                </li>
              ))}
            </ul>
          </section>
        )}

        {openaiYaml && (
          <section className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              Agent metadata
            </h2>
            <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted/50 p-4 font-mono text-xs text-foreground">
              <code>{openaiYaml}</code>
            </pre>
          </section>
        )}

        {document && (
          <section className="mt-10 border-t border-border pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              {entry.artifactClass === "skill" ? "SKILL.md" : "README.md"}
            </h2>
            <article className="mt-2">
              <Markdown source={stripFrontmatter(document)} />
            </article>
          </section>
        )}
      </div>
    </main>
  );
}

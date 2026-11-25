import { createFileRoute, Link } from "@tanstack/react-router";
import { COLLECTIONS } from "@/lib/commerce";
import { artifactByName } from "@/lib/foundry";
import { Eyebrow, SiteFooter, Tag } from "@/components/site/bits";

export const Route = createFileRoute("/collections/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Collections — Skills Foundry" },
      { name: "description", content: "Architecture Guardian, Provenance & Witness, and Skill Building & Release: curated bundles of catalog skills." },
      { property: "og:title", content: "Collections — Skills Foundry" },
      { property: "og:description", content: "Curated bundles of versioned engineering skills, with lifecycle and rights status on record." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://swarm.enterprises/collections" }],
  }),
  component: CollectionsIndex,
});

function CollectionsIndex() {
  return (
    <main className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <Eyebrow>Collections</Eyebrow>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">Bundles drawn from the catalog</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Explore the skills in each collection, with their versions and recorded provenance.
          The free System Architect evaluation is available now; paid collections are coming.
        </p>
        <ul className="mt-10 space-y-4">
          {COLLECTIONS.map((c) => (
            <li key={c.slug}>
              <Link to="/collections/$slug" params={{ slug: c.slug }} className="block rounded-xl border border-border bg-card p-6 hover:border-primary/50">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-foreground">{c.name}</h2>
                  {c.flagship && <Tag tone="accent">flagship</Tag>}
                  <Tag tone="warn">rights review pending</Tag>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{c.outcome}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.members.map((m) => (
                    <Tag key={m}>{artifactByName(m)?.entry.displayName ?? m}</Tag>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <SiteFooter />
    </main>
  );
}

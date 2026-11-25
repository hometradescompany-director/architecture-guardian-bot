import { createFileRoute, Link } from "@tanstack/react-router";
import { PLANS, BYO_MODEL_NOTE, EVALUATION_KIT } from "@/lib/commerce";
import { Eyebrow, SiteFooter, Tag } from "@/components/site/bits";

export const Route = createFileRoute("/pricing")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Pricing (proposed) — Skills Foundry" },
      { name: "description", content: "Free evaluation now. Proposed launch pricing: one-off collections, Foundry Pro A$39/month, Teams A$149/month — not yet on sale." },
      { property: "og:title", content: "Pricing (proposed) — Skills Foundry" },
      { property: "og:description", content: "Free evaluation now; paid plans are proposed and not yet available." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://swarm.enterprises/pricing" }],
  }),
  component: Pricing,
});

function Pricing() {
  return (
    <main className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <Eyebrow>Pricing</Eyebrow>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground">Evaluate free. Paid plans are coming.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          The free evaluation is available now. Paid plans are coming; the prices shown are provisional, in Australian
          dollars, and may change. No checkout is open yet, so nothing will be charged.
        </p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <li key={p.id} className={`flex flex-col rounded-xl border p-5 ${p.status === "available" ? "border-primary" : "border-border"} bg-card`}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold text-foreground">{p.name}</h2>
                {p.status === "available" ? <Tag tone="accent">available now</Tag> : <Tag>coming soon</Tag>}
              </div>
              <p className="mt-4 text-3xl font-semibold text-foreground">
                {p.priceAud === null ? "TBA" : p.priceAud === 0 ? "Free" : `A$${p.priceAud}`}
                {p.priceAud ? <span className="ml-1 text-sm font-normal text-muted-foreground">{p.cadence}</span> : null}
              </p>
              {p.priceAud === null && <p className="text-xs text-muted-foreground">{p.cadence} · price not set</p>}
              <p className="mt-3 text-sm text-muted-foreground">{p.summary}</p>
              <ul className="mt-4 flex-1 space-y-1.5 text-sm text-foreground">
                {p.includes.map((i) => <li key={i}>— {i}</li>)}
              </ul>
              {p.status === "available" ? (
                <>
                  <a href={EVALUATION_KIT.url} download={EVALUATION_KIT.filename} className="mt-6 rounded-md bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground hover:bg-primary/90">Download evaluation kit</a>
                  <p className="mt-2 text-center text-[11px] text-muted-foreground">{EVALUATION_KIT.displayName} only · <Link to="/catalog" className="hover:underline">browse skills</Link></p>
                </>
              ) : (
                <Link to="/collections" className="mt-6 rounded-md border border-border px-4 py-2 text-center text-sm font-medium text-foreground hover:bg-muted">See what's included</Link>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs text-muted-foreground">{BYO_MODEL_NOTE}</p>
      </div>
      <SiteFooter />
    </main>
  );
}

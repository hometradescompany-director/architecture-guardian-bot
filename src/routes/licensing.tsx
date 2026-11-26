import { createFileRoute, Link } from "@tanstack/react-router";
import licence from "../../public/licenses/system-architect-2.0.0.txt?raw";
import { EVALUATION_KIT } from "@/lib/commerce";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/site/bits";

export const Route = createFileRoute("/licensing")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "System Architect licence — Skills Foundry" },
      { name: "description", content: "Free personal and internal commercial use of System Architect 2.0.0. Adapt it for your projects; no resale or redistribution of the skill." },
      { property: "og:title", content: "System Architect licence — Skills Foundry" },
      { property: "og:description", content: "Use and adapt the evaluation skill internally, including in business projects. Your independently created work remains yours." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://swarm.enterprises/licensing" }],
  }),
  component: Licensing,
});

function Licensing() {
  return <main className="bg-background">
    <div className="mx-auto max-w-4xl px-6 py-14">
      <h1 className="text-3xl font-semibold text-foreground">System Architect licence</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Free to use and adapt for personal projects and internal business work. Do not resell or redistribute the skill. You may sell the independent work you create with its assistance.</p>
      <p className="mt-3 text-sm text-muted-foreground">These terms apply only to the identified System Architect 2.0.0 kit, not other Foundry artifacts or private skills. The current evaluation download includes LICENSE.txt and an installation guide that references it; the skill files and their content hash are unchanged.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild><a href={EVALUATION_KIT.licenceUrl} download="system-architect-2.0.0-LICENSE.txt">Download licence</a></Button>
        <Button asChild variant="outline"><Link to="/connect" hash="system-architect-install">Installation walkthrough</Link></Button>
      </div>
      <pre className="mt-8 whitespace-pre-wrap break-words border-t border-border pt-6 font-mono text-xs leading-relaxed text-foreground">{licence}</pre>
    </div>
    <SiteFooter />
  </main>;
}
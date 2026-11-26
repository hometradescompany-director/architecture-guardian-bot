import { Button } from "@/components/ui/button";
import { EVALUATION_KIT } from "@/lib/commerce";
import type { ReactNode } from "react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">{children}</p>;
}

export function Tag({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "accent" | "warn" }) {
  const tones = {
    muted: "border-border text-muted-foreground",
    accent: "border-primary/40 bg-primary/10 text-primary",
    warn: "border-destructive/40 bg-destructive/10 text-destructive",
  } as const;
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function CopyBlock({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-lg border border-border bg-muted/40">
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
        <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            void navigator.clipboard.writeText(value).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            });
          }}
          className="text-[11px] font-medium text-primary hover:underline"
        >
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre className="overflow-x-auto px-3 py-2.5 font-mono text-xs leading-relaxed text-foreground">{value}</pre>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <p>
          Skills Foundry · Endless Technologies. Pages are projections of the repository; source systems stay
          authoritative.
        </p>
        <nav className="flex flex-wrap gap-4">
          <Link to="/catalog" className="hover:text-foreground">Catalog</Link>
          <Link to="/collections" className="hover:text-foreground">Collections</Link>
          <Link to="/pricing" className="hover:text-foreground">Pricing</Link>
          <Link to="/connect" className="hover:text-foreground">Connect</Link>
          <Link to="/licensing" className="hover:text-foreground">Licence</Link>
        </nav>
      </div>
    </footer>
  );
}

export function EvaluationKitDownload({ compact = false }: { compact?: boolean }) {
  const kit = EVALUATION_KIT;
  return (
    <div className={compact ? "" : "rounded-xl border border-primary bg-card p-5"}>
      <a
        href={kit.url}
        download={kit.filename}
        className="inline-block rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Download free evaluation kit
      </a>
      <p className="mt-2 text-xs text-muted-foreground">
        {kit.displayName} {kit.version} · {kit.scope} Includes SKILL.md, references, release record, install guide and LICENSE.txt.
      </p>
      <Link to="/connect" hash="system-architect-install" className="mt-2 inline-block text-xs font-medium text-primary underline underline-offset-4">
        Installation walkthrough &amp; first-use example
      </Link>
      {!compact && <p className="mt-1 break-all font-mono text-[11px] text-muted-foreground">{kit.contentHash}</p>}
      <p className="mt-2 text-xs text-muted-foreground">Free personal and internal commercial use; no skill resale or redistribution. LICENSE.txt is included. <Link to="/licensing" className="text-primary underline underline-offset-4">Read the licence</Link> or <a href={kit.licenceUrl} download="system-architect-2.0.0-LICENSE.txt" className="text-primary underline underline-offset-4">download a separate copy</a>.</p>
    </div>
  );
}

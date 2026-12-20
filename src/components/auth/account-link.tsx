import { Link } from "@tanstack/react-router";
import { useSession } from "@/hooks/use-session";

const NAV = [
  { to: "/catalog", label: "Browse skills" },
  { to: "/collections", label: "Collections" },
  { to: "/pricing", label: "Pricing" },
  { to: "/connect", label: "Connect" },
  { to: "/architecture-review", label: "Review a change" },
] as const;

/** Site navigation plus account state. Signing in grants no paid access. */
export function AccountBar() {
  const { session, ready } = useSession();
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3 text-sm">
        <Link to="/" className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
          Skills Foundry
        </Link>
        <nav className="order-3 flex w-full gap-5 overflow-x-auto text-muted-foreground sm:order-none sm:w-auto">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="whitespace-nowrap hover:text-foreground"
              activeProps={{ className: "whitespace-nowrap text-foreground font-medium" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        {!ready ? (
          <span className="h-4 w-16" aria-hidden="true" />
        ) : session ? (
          <Link to="/account" className="max-w-[45vw] truncate text-xs font-medium text-foreground hover:underline">
            {session.user.email ?? "Account"}
          </Link>
        ) : (
          <Link to="/auth" className="text-xs font-medium text-foreground hover:underline">
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}

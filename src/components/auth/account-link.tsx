import { Link } from "@tanstack/react-router";
import { useSession } from "@/hooks/use-session";

/** Slim top bar: shows "Sign in" when signed out, the account when signed in. */
export function AccountBar() {
  const { session, ready } = useSession();
  return (
    <div className="border-b border-border bg-background">
      <div className="mx-auto flex h-10 max-w-6xl items-center justify-between px-6 text-xs">
        <Link to="/" className="font-mono uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
          Skills Foundry
        </Link>
        {!ready ? (
          <span className="h-4 w-16" aria-hidden="true" />
        ) : session ? (
          <Link to="/account" className="font-medium text-foreground hover:underline">
            {session.user.email ?? "Account"}
          </Link>
        ) : (
          <Link to="/auth" className="font-medium text-foreground hover:underline">
            Sign in
          </Link>
        )}
      </div>
    </div>
  );
}

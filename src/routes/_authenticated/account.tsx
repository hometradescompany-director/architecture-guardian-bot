import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/account")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Your account — Skills Foundry" },
      { name: "description", content: "Your Skills Foundry account and sign-out." },
      { property: "og:title", content: "Your account — Skills Foundry" },
      { property: "og:description", content: "Your Skills Foundry account and sign-out." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  const provider = (user.app_metadata["provider"] as string | undefined) ?? "email";

  return (
    <main className="mx-auto max-w-2xl px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Account</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">You're signed in</h1>
      <dl className="mt-8 space-y-3 rounded-xl border border-border bg-card p-5 text-sm">
        <div className="flex gap-4">
          <dt className="w-28 shrink-0 text-muted-foreground">Email</dt>
          <dd className="text-foreground">{user.email ?? "—"}</dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-28 shrink-0 text-muted-foreground">Signed in with</dt>
          <dd className="capitalize text-foreground">{provider}</dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-28 shrink-0 text-muted-foreground">Member since</dt>
          <dd className="text-foreground">{new Date(user.created_at).toLocaleDateString()}</dd>
        </div>
      </dl>
      <section className="mt-8 rounded-xl border border-border p-5 text-sm">
        <h2 className="font-semibold text-foreground">Your access</h2>
        <dl className="mt-3 space-y-2">
          <div className="flex gap-4"><dt className="w-28 shrink-0 text-muted-foreground">Plan</dt><dd className="text-foreground">Free evaluation</dd></div>
          <div className="flex gap-4"><dt className="w-28 shrink-0 text-muted-foreground">Paid access</dt><dd className="text-foreground">None — paid plans are not on sale yet</dd></div>
          <div className="flex gap-4"><dt className="w-28 shrink-0 text-muted-foreground">Paid downloads</dt><dd className="text-foreground">Not available yet</dd></div>
        </dl>
        <p className="mt-3 text-xs text-muted-foreground">Signing in does not unlock paid collections. <Link to="/pricing" className="text-primary hover:underline">See what is planned</Link>.</p>
      </section>
      <Button variant="outline" className="mt-6" onClick={() => void signOut()}>
        Sign out
      </Button>
    </main>
  );
}

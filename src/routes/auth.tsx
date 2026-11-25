import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GoogleMark } from "@/components/auth/google-mark";
import { safeRedirectPath } from "@/lib/auth/safe-redirect";

type Mode = "sign-in" | "sign-up" | "forgot";

const RETURN_KEY = "skills-foundry:return-to";

export const Route = createFileRoute("/auth")({
  staticData: { sitemap: false },
  validateSearch: (search: Record<string, unknown>): { redirect?: string } =>
    typeof search["redirect"] === "string" ? { redirect: search["redirect"] } : {},
  head: () => ({
    meta: [
      { title: "Sign in — Skills Foundry" },
      {
        name: "description",
        content: "Sign in or create a Skills Foundry account with email, Google or Lovable.",
      },
      { property: "og:title", content: "Sign in — Skills Foundry" },
      {
        property: "og:description",
        content: "Sign in or create a Skills Foundry account with email, Google or Lovable.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [mode, setMode] = useState<Mode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Already signed in (or just returned from Google/Lovable): go on.
  useEffect(() => {
    const goOn = () => {
      const stored = sessionStorage.getItem(RETURN_KEY);
      sessionStorage.removeItem(RETURN_KEY);
      void navigate({ to: safeRedirectPath(search.redirect ?? stored), replace: true });
    };
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) goOn();
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) goOn();
    });
    return () => data.subscription.unsubscribe();
  }, [navigate, search.redirect]);

  function switchMode(next: Mode) {
    setMode(next);
    setNotice(null);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice(null);
    try {
      if (mode === "sign-in") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else if (mode === "sign-up") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/auth" },
        });
        if (error) throw error;
        if (!data.session) {
          setNotice(`Check ${email} for a confirmation link to finish creating your account.`);
          setPassword("");
        }
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + "/reset-password",
        });
        if (error) throw error;
        setNotice(`If an account exists for ${email}, a reset link is on its way.`);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function onProvider(provider: "google" | "lovable") {
    if (search.redirect) sessionStorage.setItem(RETURN_KEY, search.redirect);
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: window.location.origin + "/auth",
    });
    if (result.error) {
      toast.error(result.error.message || "Sign-in was cancelled or failed.");
    }
    // Success (popup or redirect) is handled by the session listener above.
  }

  const title =
    mode === "sign-in" ? "Sign in" : mode === "sign-up" ? "Create your account" : "Reset your password";

  return (
    <main className="flex min-h-[calc(100vh-2.5rem)] items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-sm">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Skills Foundry
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{title}</h1>

        {mode !== "forgot" && (
          <div className="mt-8 space-y-3">
            <Button
              type="button"
              onClick={() => void onProvider("google")}
              className="h-10 w-full gap-[10px] border border-google-border bg-google px-3 font-google text-sm font-medium text-google-foreground shadow-none hover:bg-google/90"
            >
              <GoogleMark />
              Continue with Google
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => void onProvider("lovable")}
              className="h-10 w-full"
            >
              <LovableMark className="!size-[18px]" />
              Continue with Lovable
            </Button>
            <div className="flex items-center gap-3 py-2 text-[11px] uppercase tracking-wide text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              or with email
              <span className="h-px flex-1 bg-border" />
            </div>
          </div>
        )}

        <form onSubmit={onSubmit} className={mode === "forgot" ? "mt-8 space-y-4" : "space-y-4"}>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          {mode !== "forgot" && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {mode === "sign-in" && (
                  <button
                    type="button"
                    onClick={() => switchMode("forgot")}
                    className="text-xs text-muted-foreground hover:text-foreground hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <Input
                id="password"
                type="password"
                autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
                required
                minLength={mode === "sign-up" ? 8 : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          )}
          <Button type="submit" className="h-10 w-full" disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "sign-in"
                ? "Sign in"
                : mode === "sign-up"
                  ? "Create account"
                  : "Send reset link"}
          </Button>
        </form>

        {notice && (
          <p role="status" className="mt-4 rounded-md border border-border bg-muted/50 p-3 text-sm text-foreground">
            {notice}
          </p>
        )}

        <p className="mt-6 text-sm text-muted-foreground">
          {mode === "sign-in" ? (
            <>
              New here?{" "}
              <button type="button" onClick={() => switchMode("sign-up")} className="font-medium text-foreground hover:underline">
                Create an account
              </button>
            </>
          ) : (
            <>
              {mode === "sign-up" ? "Already have an account?" : "Remembered it?"}{" "}
              <button type="button" onClick={() => switchMode("sign-in")} className="font-medium text-foreground hover:underline">
                Sign in
              </button>
            </>
          )}
        </p>
      </div>
    </main>
  );
}

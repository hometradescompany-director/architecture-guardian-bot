<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Causality Gundam MCP: `/mcp` is a stateless bearer-token adapter in `src/lib/mcp/*.server.ts` serving a generated server-only projection of `plugins/causality-gundam`; the plugin stays canonical, and private skill bodies must never enter viewer globs or browser bundles — why: private payload custody and a single source of truth.
- MCP token rotation uses a two-slot overlap (current + optional _NEXT secret) entered only via the secure secret form; the app never writes or returns secrets — why: zero-downtime rotation without exposing values.
- App sign-in uses Lovable Cloud auth (email/password, Google, Lovable); signed-in pages live under `src/routes/_authenticated/` and no local profile table exists — why: shared user profiles must have one owning Atlas backend, never a duplicate copy here.
- Commercial pages (`/`, `/collections`, `/pricing`, `/connect`) read `src/lib/commerce.ts`, a metadata projection that references catalog names and never globs skill bodies; paid plans stay `proposed_unavailable` until billing, entitlements and rights review exist — why: no second skill store and no false availability.
- Public viewer bundles skill/tooling bodies only from the explicit allowlist in `src/lib/public-docs.ts` mirrored by literal globs in `src/lib/foundry.ts`; catalog metadata alone lists other artifacts — why: restoring or importing a skill must never auto-publish its body.
- Free evaluation downloads are immutable exporter releases packed by `tooling/evaluation-kit/build.mjs` into `public/downloads/` (fixed allowlisted file, GNU tar deterministic, `--check` verifies) — why: reproducible, provenance-bearing delivery without a generic file endpoint.

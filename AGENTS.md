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
- Search discovery uses the router-derived sitemap with required per-route decisions and public catalog metadata for artifact URLs; omit inferred lastmod timestamps — why: route changes stay discoverable without exposing authenticated content or inventing freshness.
- Artifact pages own the primary H1; render documentation headings one level lower without editing authored files — why: preserve canonical doctrine while keeping a clear page hierarchy.

- Commercial pages are metadata-only projections referencing canonical catalog identities; pricing remains provisional and signing in grants no paid entitlement — why: avoid duplicate storage or invented billing authority.
- Public skill bodies require the explicit reviewed allowlist in `src/lib/public-docs.ts` and matching literal Vite imports; imported catalog entries alone never authorize publication — why: preserve private payload custody during source restoration.
- Evaluation archives are versioned static exporter releases plus an external install guide and licence; bytes must reproduce from `tooling/evaluation-kit/build.mjs`, retaining prior URLs — why: preserve canonical hashes and delivery history without arbitrary file access.
- Evaluation licence text is owned by the public sidecar, rendered verbatim by the licensing route and copied into the archive outside skill/ — why: maintain one authoritative terms document without changing hashed skill bytes.
- Public catalog data uses the explicit generated summary projection, never raw canonical catalog/release imports; detailed records remain unavailable until a verified paid-entitlement authority exists — why: removing fields after bundling or treating sign-in as payment is not access control.
- Architecture review uses an authenticated same-origin streamed server route, the canonical procedure plus target-specific doctrine, and user-supplied evidence only; no repo search or paid metadata access is inferred — why: advisory model output is not verified source evidence or entitlement.
- AI review gateway pause state is service-only infrastructure data, persisted on credit/policy/access denials and checked before every call; proposals and answers are not stored — why: prevent repeated billed/denied requests across reloads without creating a second user-data store.
- Authentication emails use the managed SDK handler and six branded React Email templates; preserve SDK verification and keep /lovable/email routes outside sign-in redirects and sitemaps — why: security and delivery stay managed without duplicate email infrastructure.
- Behavioural skill evaluations live in `tooling/evaluations/<skill>/` as a synthetic fixture, a pre-registered answer key and a deterministic scorer; prompt packs holding skill bodies are written outside the repository and no result is recorded without an actual run — why: comparable arms and private payload custody without fabricated evidence.

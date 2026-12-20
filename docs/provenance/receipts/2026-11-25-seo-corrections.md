# SEO corrections — 25 November 2026

## Findings and rule

One fresh foundation failure: missing sitemap. Three older source-confirmed failures: multiple artifact H1s, generic root title, generic social title. Public pages need descriptive titles and a clear heading hierarchy; private account and connector paths must not be advertised for discovery.

## Complete route audit (code inspected)

- `/`: descriptive title/description and social metadata; updated generic social title and stale fixed skill count; canonical and og:url reference the page itself; included in sitemap.
- `/artifact/$name`: individual metadata from the existing catalog; added self-canonical and og:url; displayed documentation headings shifted below page H1 without changing canonical source; public catalog URLs included.
- `/auth`: existing unique complete metadata preserved; excluded from sitemap.
- `/reset-password`: existing unique complete metadata preserved; added leaf noindex and excluded from sitemap.
- `/account`: existing complete unique metadata and sign-in guard preserved; excluded through authenticated subtree.
- Root and authenticated layout: inspected; sitewide root defaults only, authenticated subtree excluded.
- `/mcp`: inspected; excluded, bearer handling/rotation untouched.
- `/sitemap.xml`: router-derived static paths plus existing public catalog records, not a doctrine database; robots reference added. No authoritative page update timestamps available, so no lastmod emitted.
- All Markdown callers: only the artifact route uses this renderer (checked source); no canonical skill files or plugin payload changed.
- No background jobs or database functions generate SEO metadata; no such surfaces changed.

## Executed verification

- `bun test ./tooling/seo ./tooling/auth`: exit 0, 10 passed, 0 failed.
- Automatic preview build: `build OK` at 23:24:36 and 23:24:42 UTC.
- Playwright actual homepage → Event Spine Designer link: one H1, no document H1, self-canonical, correct title, no page errors.
- Preview `/sitemap.xml`: HTTP 200, XML parsed, 107 unique public URLs; auth, reset, account and MCP absent; no fabricated lastmod.
- Reset page noindex checked; signed-out account still redirects to sign-in.

Findings marked fixed awaiting scanner verification, not certified passing. No publication, secret changes, permissions changes or content promotion. Live SEO changes require the next publish; Google indexing and rankings are not established by these checks.
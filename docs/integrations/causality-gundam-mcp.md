# Causality Gundam MCP adapter

Thin, stateless, read-only MCP endpoint over the canonical plugin `plugins/causality-gundam` (v0.2.0, eight skills). The plugin stays the source of truth; the adapter only serves its text.

## Surface

| Item | Value |
| --- | --- |
| Route | `POST /mcp` (Streamable HTTP, stateless, JSON responses). `GET`/`DELETE` → 405 |
| Auth | `Authorization: Bearer <token>` on every request, discovery included |
| Server env key | `CAUSALITY_GUNDAM_MCP_TOKEN` (server-only secret) |
| Unset key | `503` — fails closed |
| Missing/wrong token | `401` + `WWW-Authenticate: Bearer` |
| Foreign browser `Origin` | `403`; no CORS headers are emitted |
| Body limit | 64 KiB → `413` |
| Malformed JSON | `400`, JSON-RPC `-32700` |
| Caching | `Cache-Control: no-store` on every response |
| SDK | `@modelcontextprotocol/sdk` 1.32.1, `WebStandardStreamableHTTPServerTransport` |
| Protocol versions | `2025-11-25`, `2025-06-18`, `2025-03-26`, `2024-11-05`, `2024-10-07` |

Tools (both `readOnlyHint: true`):

- `causality_gundam_list_skills` — names, descriptions, source paths, sha256, plugin version.
- `causality_gundam_get_skill` — `{ skill }` from a fixed enum of the eight names; returns the exact canonical `SKILL.md` text with source, version and sha256. Arbitrary paths are not accepted.

Every response says these are methodologies for the client to execute, not server memory operations.

## Payload custody

- `src/lib/mcp/causality-gundam-payload.server.ts` is a generated, server-only projection. Regenerate with `bun run mcp:payload`. Drift fails `bun run mcp:payload -- --check` and the fidelity test.
- The Foundry viewer excludes the `atlas-*` and `semantic-gravity` skill bodies from its glob imports, so no browser asset contains them. The test suite checks this against `dist/client`.
- This repository is private. Do not copy the payload into public repositories.

## Verify

```sh
bun run test:mcp   # payload drift check, build, 19 integration tests incl. client-bundle scan
```

## Known limitations

- Static bearer token: no OAuth, no per-user identity, no scopes. Rotation means changing the secret and every client.
- No rate limiting.
- The published Lovable site's visibility settings sit in front of `/mcp`. A workspace-restricted publish may block external clients. Verify after deployment.
- Stateless: no sessions, no server-sent notifications, no resumability.

## Deployment status

Not deployed or connected yet. Connection-form values (URL, auth) will be added here only after a deployed endpoint has been verified with a real token.

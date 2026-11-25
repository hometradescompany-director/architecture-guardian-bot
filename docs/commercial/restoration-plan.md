# Approved evaluation restoration — 25 November 2026

Restore the previously approved product journey from `2392f88` and `f42cdbb`, not an entire historical repository snapshot. Preserve the expanded catalog, current SEO and authentication, backend configuration, MCP adapter and canonical skill bytes.

## Architecture gate — System Architect

- Existing capability: the catalog, authored System Architect skill, target profiles and exporter already exist. The approved commerce projection and static evaluation kit survive in source history; current `/catalog` and download requests both return 404.
- Owns: presentation metadata and a generated static evaluation package, not a new registry or source of skill truth.
- Knows: canonical catalog identities, reviewed public documents and exporter release manifests.
- Emits: no new persistent state-change events; downloading a static package adds no runtime authority or billing state.
- Relationships: collection members reference catalog names; the evaluation package references the canonical skill, generic target and exact release hash.

## Bounded changes

1. Restore homepage, searchable catalog, collections, provisional pricing, Connect and navigation from approved history.
2. Restore the reviewed-document allowlist and dependency normalization without altering catalog or private sources.
3. Restore the exact generic release and static tarball; revalidate canonical bytes and reproducibility with existing exporter tooling.
4. Retain current leaf SEO, account guards and production MCP URL. No secrets, checkout, entitlements, deployment or lifecycle promotion.
5. Verify affected tests and real desktop/mobile downloads, then record evidence and commit.
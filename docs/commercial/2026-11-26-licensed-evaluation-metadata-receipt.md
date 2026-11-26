# Licensed evaluation packaging and detailed metadata custody

Date: 26 November 2026. Owner-authorised bounded build; no deployment.

## Delivery
- Current archive: `/downloads/system-architect-2.0.0-generic-evaluation-licensed.tar.gz`.
- Includes authoritative `LICENSE.txt` copied verbatim from the public sidecar and an explicit licence section in `INSTALL.md`; both are outside `skill/`.
- Canonical skill files, exporter `release.json`, attribution and content hash are unchanged: `sha256:90587c41e4af2ee9c788f95a5cad2c48b8854338e41c742bd69d538acb1f9076`.
- The sidecar's closing distribution note now describes inclusion. No licence grant, prohibition or scope changed.
- Historical archive remains unchanged at its prior URL. Current download links and extraction instructions use the new archive. No archive endpoint or arbitrary file access was added.

## Metadata boundary
- Canonical catalog and release JSON no longer enter the public browser graph. A deterministic, explicit projection selects only artifact identity, display name, version, lifecycle and target labels. No fields are merely hidden after being delivered.
- Provenance, dependencies, validation details, consumers, transformation notes and release records are removed from public artifact, catalog and collection views. Public names, summaries and reviewed public skill bodies remain.
- Canonical records, private skill bodies, lifecycle, ownership and MCP permissions remain untouched. No secret changes or shared profile storage.
- There is no configured billing/paid-entitlement authority. Detailed metadata is therefore unavailable even to signed-in free accounts; no paid retrieval is claimed. Enabling retrieval is blocked until an actual authority can verify payment server-side, not through a client flag or user-editable profile field.
- Explicit public exception: the requested free evaluation kit retains its own exact release/provenance record and hash for file verification. This is not blanket publication of catalog/release records for other artifacts.

## Verification
- New archive/metadata tests failed before implementation (missing archive licence, raw catalog import and absent public projection). Initial test syntax error was corrected before the genuine red run.
- `bun test tooling/commerce tooling/evaluation-kit/evaluation-kit.test.ts`: exit 0, **30 passed, 0 failed**. Includes new-field injection exclusion, canonical summary preservation, public allowlist/unreviewed-skill exclusion, archive exact inventory, byte equality and reproducibility.
- `node tooling/evaluation-kit/build.mjs --check`: exit 0, reproducible.
- `node tooling/commerce/generate-public-catalog.mjs --check`: exit 0, no projection drift.
- `bun test tooling/commerce tooling/evaluation-kit/evaluation-kit.test.ts tooling/mcp`: exit 1, **65 passed, 1 failed**. MCP **35/36**; the sole failure is the existing compiled-browser exclusion test requiring `.output/public`, which the automatic preview build does not leave here. No tests were weakened or skipped.
- Automatic preview compilation: latest observed `build OK`; no manual build/typecheck run, as the platform performs compilation checks automatically. No separate typecheck result is claimed.
- Playwright exit 0: desktop anonymous, 402×874 mobile anonymous and authenticated free-account checks. Confirmed session on `/account`, clicked real download, checked exact tarball bytes, authoritative licence bytes, INSTALL reference, canonical skill file bytes, no detailed provenance heading, no sensitive transformation marker in HTML or loaded JavaScript, no catalog consumer/test fields, no collection validation column, pricing-link navigation, and no runtime errors. Restricted-section screenshots were visually reviewed at both widths.
- Full Foundry and Holonata suites were not rerun; their existing baseline gaps are not certified resolved.

## Outstanding
- Verified paid retrieval awaits a real billing/entitlement authority; this build does not invent one or configure payments.
- Production still uses its existing deployment. No publication, GitHub PR changes or secret operations were performed.
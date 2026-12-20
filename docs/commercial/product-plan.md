# Skills Foundry commercial product plan (recovered, provisional)

Recorded 2026-11-24. Source: earlier owner/ChatGPT proposal, recovered in this project's chat. Prices are owner-revisable proposals, not approved charges.

- Positioning: reusable engineering procedures (SKILL.md) with provenance, quality records and portability, used in the buyer's own assistant (bring your own model; third-party model/API costs stay with the buyer). Unblocked (getunblocked.com) is positioning inspiration only; we do not claim its enterprise ingestion or permission model.
- Offers: free evaluation; one-off collection purchases (price not set); Foundry Pro A$39/month; Teams A$149/month.
- Collections reference canonical catalog identities only (`src/lib/commerce.ts`): Architecture Guardian (flagship), Provenance & Witness, Skill Building & Release.
- Architecture Guardian PR integration is a planned future product, not an operating service.
- Free evaluation (available now): the System Architect 2.0.0 evaluation kit, a static exporter-built archive at `/downloads/system-architect-2.0.0-generic-evaluation-licensed.tar.gz` (built by `tooling/evaluation-kit/build.mjs`; one skill, not a paid collection). LICENSE.txt and INSTALL.md sit outside the unchanged hashed skill tree. The original archive URL is retained unchanged for historical downloads.
- Premium roadmap: Causality Gundam (`atlas-*`, `semantic-gravity`) is a planned premium suite for licensed customers. Its bodies stay server-only (private custody), which does not prevent licensed, authenticated per-customer delivery. Gates before offering: each skill passes structural validation and leaves draft; third-party rights and final distribution terms reviewed; per-customer authenticated access exists. Not sale-ready today; all eight remain draft.
- Packaging the owner's Foundry work is already authorised by the owner; no extra permission step is required for ordinary implementation. Concrete review is still needed for unknown third-party rights and final distribution terms.
- Customer pages say "evaluation available, paid plans coming" with provisional AUD prices. Internal launch blockers live in the readiness receipts, not on the pricing page.

## Remaining setup before paid plans (owner/developer view)

### System Architect licence — owner-selected 25 November 2026
The free System Architect 2.0.0 generic kit permits personal and internal commercial use and adaptation, but not resale or redistribution of the skill. Independent work created with its assistance may be commercialised. The scoped grant covers only rights controlled by the licensor, preserving third-party notices and private-artifact custody. Full terms: `public/licenses/system-architect-2.0.0.txt`, displayed at `/licensing`, copied verbatim into the new licensed archive, and downloadable separately. Only the closing packaging note changed; the grant and restrictions are unchanged. This does not clear rights for other catalog entries or create paid access. Legal enforceability has not been independently reviewed by counsel.

### Detailed metadata custody — owner-selected 26 November 2026
Public artifact names, summaries, versions, lifecycle and target labels remain discoverable. Provenance, dependencies, validation details, consumers, transformation notes and release records are not imported into the browser data graph. Canonical records remain intact in the private source repository. The generated allowlisted projection is reproducible with `node tooling/commerce/generate-public-catalog.mjs` (`--check` verifies drift).

No billing or verified paid entitlement authority exists. Detailed metadata therefore stays unavailable to all app accounts; a free sign-in cannot unlock it, and no fake payment claim or client-side flag is accepted. Paid retrieval is not implemented or claimed. Integrate the actual billing authority before enabling any private-record endpoint. The explicitly requested free evaluation archive remains a public exception with its exact release/provenance record and integrity hash; removing those would contradict its verified delivery contract. This does not change existing bearer-key MCP permissions or private skill custody.

- Checkout: no payment provider configured; choose and connect one.
- Entitlements: no access record links an account to a plan; sign-in grants nothing paid.
- Delivery: per-customer download/MCP access for paid content (licence-bound keys or accounts).
- One-off collection price not set; A$39 / A$149 are provisional.
- Source restoration PR (architecture-guardian-bot#1) unmerged; restored skills will appear as catalog metadata only until added to the public-document allowlist (`src/lib/public-docs.ts`).

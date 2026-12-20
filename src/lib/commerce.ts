/**
 * Commercial presentation layer — public metadata projection only.
 *
 * Collections reference canonical catalog identities (`catalog/<name>.json`) by name.
 * Nothing here copies, rewrites or stores skill bodies; it is not a second skill store.
 * Paid prices are PROPOSED launch prices (AUD) and revisable. No paid product is
 * purchasable yet: there is no checkout or entitlement service. The free evaluation
 * kit is a real, static, exporter-built download (see EVALUATION_KIT).
 */

export type RightsReview = "pending_owner_review" | "cleared" | "blocked";

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  outcome: string;
  /** Canonical catalog names, in presentation order. */
  members: string[];
  rightsReview: RightsReview;
  rightsNote: string;
  /** Explicit future work that must never be presented as operating today. */
  planned?: string[];
  flagship?: boolean;
}

export const COLLECTIONS: Collection[] = [
  {
    slug: "architecture-guardian",
    name: "Architecture Guardian",
    tagline: "Procedures that keep changes inside the architecture you already have.",
    outcome:
      "Search before building, extend instead of duplicating, keep systems event-driven and data normalised — as repeatable agent procedures.",
    members: [
      "system-architect",
      "event-spine-designer",
      "module-scaffolder",
      "registry-designer",
      "migration-author",
      "federation-contract-author",
      "security-reviewer",
    ],
    rightsReview: "pending_owner_review",
    rightsNote:
      "Packaging the owner's Foundry work is authorised. Unknown third-party rights and final distribution terms still require review.",
    planned: [
      "GitHub pull-request review integration that applies these procedures automatically. Not built; no PR bot is operating.",
    ],
    flagship: true,
  },
  {
    slug: "provenance-witness",
    name: "Provenance & Witness",
    tagline: "Know where every claim came from, and say plainly what is unknown.",
    outcome:
      "Trace sources, record typed absence instead of guessing, review evidence before it becomes doctrine, and keep lessons reusable.",
    members: ["provenance-guardian", "witness-integrator", "epistemic-reviewer", "knowledge-capture"],
    rightsReview: "pending_owner_review",
    rightsNote:
      "witness-integrator targets Atlas only; general applicability is unverified. Final distribution terms remain under review.",
  },
  {
    slug: "skill-building-release",
    name: "Skill Building & Release",
    tagline: "Harvest, lint, version and export your own skills with provenance.",
    outcome:
      "Turn working practice into versioned SKILL.md artifacts, check them against doctrine rules, and export per-target releases deterministically.",
    members: ["skill-harvester", "doctrine-linter", "skill-exporter"],
    rightsReview: "pending_owner_review",
    rightsNote: "Tooling and skill authored here; packaging is authorised. Final distribution terms remain under review.",
  },
];

/**
 * Skills whose bodies are private: served only server-side (authenticated /mcp), never
 * bundled into public pages. Private is a custody rule, not a ban on selling them —
 * see PREMIUM_ROADMAP for licensed, per-customer delivery.
 */
export const PRIVATE_ARTIFACT_PREFIXES = ["atlas-", "semantic-gravity"];

export interface PremiumSuite {
  slug: string;
  name: string;
  summary: string;
  /** Canonical catalog names; bodies stay server-only. */
  members: string[];
  status: "planned";
  /** Each gate must be met before the suite can be offered. */
  gates: string[];
}

/** Future premium suites. Planned, not sale-ready; listed so the roadmap is not narrowed. */
export const PREMIUM_ROADMAP: PremiumSuite[] = [
  {
    slug: "causality-gundam",
    name: "Causality Gundam (premium suite)",
    summary:
      "Eight memory and continuity methodologies, delivered privately to licensed customers. Bodies stay server-side; never public.",
    members: [
      "atlas-continuity",
      "atlas-episodic-memory",
      "atlas-heartbeat",
      "atlas-memory-witness",
      "atlas-procedural-memory",
      "atlas-semantic-memory",
      "atlas-working-memory",
      "semantic-gravity",
    ],
    status: "planned",
    gates: [
      "Each skill passes structural validation and leaves draft",
      "Third-party rights and final distribution terms reviewed",
      "Per-customer authenticated access (licence-bound keys or accounts)",
    ],
  },
];

/** Free evaluation download: one exporter-built, immutable package at a fixed URL. */
export const EVALUATION_KIT = {
  skill: "system-architect",
  displayName: "System Architect",
  version: "2.0.0",
  target: "generic",
  url: "/downloads/system-architect-2.0.0-generic-evaluation-licensed.tar.gz",
  filename: "system-architect-2.0.0-generic-evaluation-licensed.tar.gz",
  licenceUrl: "/licenses/system-architect-2.0.0.txt",
  contentHash: "sha256:90587c41e4af2ee9c788f95a5cad2c48b8854338e41c742bd69d538acb1f9076",
  label: "System Architect evaluation kit",
  scope: "One skill for evaluation — not a whole paid collection.",
} as const;

/** True only when billing exists, the plan is available and (for collections) rights are cleared. */
export const BILLING_CONFIGURED = false;
export function isPurchasable(plan: Plan, collection?: Collection): boolean {
  if (!BILLING_CONFIGURED || plan.priceAud === 0 || plan.priceAud === null) return false;
  if (plan.status !== "available") return false;
  return collection ? collection.rightsReview === "cleared" : true;
}

export interface Plan {
  id: string;
  name: string;
  priceAud: number | null;
  cadence: string;
  status: "available" | "proposed_unavailable";
  summary: string;
  includes: string[];
}

/** Proposed launch pricing. Owner may revise; edit here only. */
export const PLANS: Plan[] = [
  {
    id: "evaluate",
    name: "Free evaluation",
    priceAud: 0,
    cadence: "",
    status: "available",
    summary: "Download the System Architect evaluation kit and browse every public skill.",
    includes: [
      "System Architect 2.0.0 evaluation kit (download)",
      "Full public catalog and artifact pages",
      "Collection contents, versions and lifecycle",
      "Free account (no paid access attached)",
    ],
  },
  {
    id: "collection",
    name: "One-off collection",
    priceAud: null,
    cadence: "per collection",
    status: "proposed_unavailable",
    summary: "Buy a single collection outright. Price not yet set.",
    includes: ["One collection's released artifacts", "Exports for supported targets", "Provenance receipts"],
  },
  {
    id: "pro",
    name: "Foundry Pro",
    priceAud: 39,
    cadence: "per month",
    status: "proposed_unavailable",
    summary: "All released collections for one developer, as they ship.",
    includes: ["Every released collection", "New versions as released", "Bring your own model"],
  },
  {
    id: "teams",
    name: "Teams",
    priceAud: 149,
    cadence: "per month",
    status: "proposed_unavailable",
    summary: "Shared access for a team.",
    includes: ["Everything in Pro", "Team access", "Bring your own model"],
  },
];

export const BYO_MODEL_NOTE =
  "Bring your own model means the skills run inside the AI assistant you already use. Your own model or API costs are yours; nothing here pays for third-party usage.";

export function collectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

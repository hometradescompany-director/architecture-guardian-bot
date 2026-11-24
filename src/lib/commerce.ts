/**
 * Commercial presentation layer — public metadata projection only.
 *
 * Collections reference canonical catalog identities (`catalog/<name>.json`) by name.
 * Nothing here copies, rewrites or stores skill bodies; it is not a second skill store.
 * Prices are PROPOSED launch prices recorded for owner review. No product is
 * purchasable: there is no billing, entitlement or download service in this project.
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
      "Authored in this Foundry from Atlas/HTC Hub doctrine. Owner sign-off on commercial terms not yet recorded.",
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
      "witness-integrator targets Atlas only; general applicability unverified. Owner sign-off not yet recorded.",
  },
  {
    slug: "skill-building-release",
    name: "Skill Building & Release",
    tagline: "Harvest, lint, version and export your own skills with provenance.",
    outcome:
      "Turn working practice into versioned SKILL.md artifacts, check them against doctrine rules, and export per-target releases deterministically.",
    members: ["skill-harvester", "doctrine-linter", "skill-exporter"],
    rightsReview: "pending_owner_review",
    rightsNote: "Tooling and skill authored here. Owner sign-off not yet recorded.",
  },
];

/** Skills whose bodies are private (server-only via /mcp). Never sold or listed in collections. */
export const PRIVATE_ARTIFACT_PREFIXES = ["atlas-", "semantic-gravity"];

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
    summary: "Browse every public skill, its provenance and test record.",
    includes: [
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

export const LAUNCH_BLOCKERS = [
  "Billing: no payment provider is configured in this project.",
  "Entitlements: no access record links an account to a paid plan; signing in grants nothing paid.",
  "Delivery: only system-architect 2.0.0 has an exported release; there is no download service.",
  "Rights: every collection is pending owner commercial review.",
  "Source restoration: the open restoration pull request (architecture-guardian-bot#1) is not merged; its skills are not in this catalog.",
  "Prices: A$39 and A$149 are proposed; one-off collection price is not set.",
];

export function collectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
